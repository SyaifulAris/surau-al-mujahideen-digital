import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Info, Play, RotateCcw, Video, XCircle } from 'lucide-react';
import { PageHeader, Pill } from '../components/ui';
import { Pawn } from '../components/Illustrations';
import { VIDEO_SURAU } from '../data/videoKuiz';
import { useTable } from '../hooks/useTable';
import type { InteractiveQuestion, InteractiveVideo } from '../types';
import { asset, cx, hashStr, safeUrl, shuffleOptions, youtubeId } from '../utils/misc';
import { ResultPanel, useFinish } from './shared';

interface DbVideo {
  id: string;
  title: string;
  description: string | null;
  category: string;
  video_url: string;
  poster_url: string | null;
  interactive_video_questions: { id: string; time_seconds: number; question: string; options: string[]; answer_index: number; explanation: string | null; source: string | null }[];
}

export default function VideoKuiz() {
  const { id } = useParams();
  const db = useTable<DbVideo>('interactive_videos', (sb) => sb.from('interactive_videos').select('*, interactive_video_questions(*)').eq('status', 'published').order('created_at', { ascending: false }), { realtime: ['interactive_videos', 'interactive_video_questions'] });
  const videos: InteractiveVideo[] = useMemo(
    () => [
      VIDEO_SURAU,
      ...db.rows.map((v) => ({
        id: v.id,
        title: v.title,
        description: v.description || '',
        category: v.category,
        videoUrl: v.video_url,
        poster: v.poster_url || undefined,
        kind: (youtubeId(v.video_url) ? 'youtube' : 'mp4') as 'youtube' | 'mp4',
        questions: (v.interactive_video_questions || [])
          .sort((a, b) => a.time_seconds - b.time_seconds)
          .map((q) => ({ id: q.id, time: q.time_seconds, question: q.question, options: q.options, answer: q.answer_index, explanation: q.explanation || '', source: q.source || undefined }))
      }))
    ],
    [db.rows]
  );
  const current = videos.find((v) => v.id === id);

  if (current) return <Player key={current.id} v={current} />;
  return (
    <div>
      <PageHeader title="Kuiz Video Interaktif" subtitle="Video berhenti — soalan muncul — jawab — teruskan!" icon={Video} c={['#fca5a5', '#b91c1c']} back="/permainan" />
      <div className="grid gap-3 sm:grid-cols-2">
        {videos.map((v) => (
          <Link key={v.id} to={`/permainan/video/${v.id}`} className="clay tilt press overflow-hidden p-0!">
            <div className="relative aspect-video bg-navy-800">
              {v.poster && <img src={asset(v.poster)} alt="" className="size-full object-cover opacity-80" loading="lazy" />}
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full bg-red-600 text-white shadow-xl">
                  <Play fill="currentColor" />
                </span>
              </span>
              <span className="absolute left-3 top-3 chip bg-white/90 text-navy-700">{v.questions.length} soalan</span>
            </div>
            <div className="p-4">
              <Pill tone="gold">{v.category}</Pill>
              <p className="mt-1 font-extrabold">{v.title}</p>
              <p className="text-sm text-navy-400 dark:text-navy-200">{v.description}</p>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-4 text-xs text-navy-400">Pentadbir boleh menambah video baharu (YouTube atau fail MP4), menetapkan cap masa, soalan dan jawapan melalui Portal Pentadbir. Pastikan kebenaran jemaah dan ibu bapa diperoleh sebelum menerbitkan video yang memaparkan mereka.</p>
    </div>
  );
}

// ——— Pemain video (HTML5 MP4 atau YouTube IFrame API) ———
interface Ctl {
  play: () => void;
  pause: () => void;
  time: () => number;
  seek: (t: number) => void;
}

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => { playVideo: () => void; pauseVideo: () => void; getCurrentTime: () => number; seekTo: (t: number, a: boolean) => void; destroy: () => void } };
    onYouTubeIframeAPIReady?: () => void;
  }
}
let ytLoading: Promise<void> | null = null;
function loadYT() {
  if (window.YT?.Player) return Promise.resolve();
  if (!ytLoading)
    ytLoading = new Promise((res) => {
      window.onYouTubeIframeAPIReady = () => res();
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    });
  return ytLoading;
}

function Player({ v }: { v: InteractiveVideo }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ytRef = useRef<HTMLDivElement>(null);
  const ctl = useRef<Ctl | null>(null);
  const [answered, setAnswered] = useState<Record<string, number>>({});
  const [active, setActive] = useState<InteractiveQuestion | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [ended, setEnded] = useState(false);
  const [started, setStarted] = useState(false);
  const { finish, granted, reset } = useFinish('video');
  const answeredRef = useRef(answered);
  answeredRef.current = answered;
  const activeRef = useRef(active);
  activeRef.current = active;

  const check = useCallback(() => {
    if (!ctl.current || activeRef.current) return;
    const t = ctl.current.time();
    const q = v.questions.find((q) => answeredRef.current[q.id] === undefined && t >= q.time);
    if (q) {
      ctl.current.pause();
      setPicked(null);
      setActive(q);
    }
  }, [v.questions]);

  useEffect(() => {
    let raf = 0;
    let destroy: (() => void) | undefined;
    let poll: ReturnType<typeof setInterval> | undefined;
    if (v.kind === 'mp4') {
      const el = videoRef.current!;
      ctl.current = { play: () => void el.play(), pause: () => el.pause(), time: () => el.currentTime, seek: (t) => (el.currentTime = t) };
      const loop = () => {
        if (!el.paused) check();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    } else {
      const vid = youtubeId(v.videoUrl);
      loadYT().then(() => {
        if (!ytRef.current || !window.YT) return;
        const p = new window.YT.Player(ytRef.current, { videoId: vid, playerVars: { rel: 0, modestbranding: 1, playsinline: 1 }, events: { onStateChange: (e: { data: number }) => e.data === 0 && setEnded(true) } });
        ctl.current = { play: () => p.playVideo(), pause: () => p.pauseVideo(), time: () => p.getCurrentTime?.() || 0, seek: (t) => p.seekTo(t, true) };
        destroy = () => p.destroy();
        poll = setInterval(check, 250);
      });
    }
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(poll);
      destroy?.();
    };
  }, [v, check]);

  const shuffled = useMemo(() => (active && !active.board ? shuffleOptions(active.options, active.answer, hashStr(active.id)) : active ? { options: active.options, answer: active.answer } : null), [active]);
  const total = v.questions.length;
  const right = v.questions.filter((q) => answered[q.id] === 1).length;
  const allDone = Object.keys(answered).length === total;

  useEffect(() => {
    if (ended && allDone) finish((right / Math.max(1, total)) * 100, right * 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ended, allDone]);

  const answer = (i: number) => {
    if (!active || picked !== null || !shuffled) return;
    setPicked(i);
    setAnswered((a) => ({ ...a, [active.id]: i === shuffled.answer ? 1 : 0 }));
  };
  const resume = () => {
    setActive(null);
    setPicked(null);
    ctl.current?.play();
  };
  const restart = () => {
    setAnswered({});
    setEnded(false);
    setActive(null);
    reset();
    ctl.current?.seek(0);
    ctl.current?.play();
  };

  return (
    <div>
      <PageHeader title={v.title} subtitle={`${total} soalan interaktif`} icon={Video} c={['#fca5a5', '#b91c1c']} back="/permainan/video" />
      <div className="relative mx-auto max-w-sm overflow-hidden rounded-[2rem] bg-black shadow-[0_20px_40px_-20px_#000]" style={v.kind === 'youtube' ? { maxWidth: '48rem' } : undefined}>
        {v.kind === 'mp4' ? (
          <video
            ref={videoRef}
            src={asset(v.videoUrl)}
            poster={v.poster ? asset(v.poster) : undefined}
            playsInline
            controls={!active}
            preload="metadata"
            className="aspect-[9/16] w-full bg-black object-contain"
            onPlay={() => setStarted(true)}
            onEnded={() => setEnded(true)}
            onSeeked={check}
          />
        ) : (
          <div className="aspect-video w-full">
            <div ref={ytRef} className="size-full" />
          </div>
        )}
        {!started && v.kind === 'mp4' && !active && (
          <button onClick={() => ctl.current?.play()} className="absolute inset-0 grid place-items-center bg-black/30" aria-label="Mula video">
            <span className="grid size-20 place-items-center rounded-full bg-red-600 text-white shadow-2xl animate-pop">
              <Play size={36} fill="currentColor" />
            </span>
          </button>
        )}
        {active && shuffled && (
          <div className="absolute inset-0 overflow-y-auto bg-navy-900/80 p-3 backdrop-blur-sm animate-fade-up">
            <div className="clay p-4">
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-red-500">⏸ Video dihentikan · {Math.floor(active.time)} s</p>
              <p className="font-extrabold leading-snug">{active.question}</p>
              {active.board ? (
                <MiniBoard q={active} picked={picked} onPick={answer} />
              ) : (
                <div className="mt-3 grid gap-2">
                  {shuffled.options.map((o, i) => (
                    <button
                      key={i}
                      onClick={() => answer(i)}
                      disabled={picked !== null}
                      className={cx(
                        'press rounded-2xl border-2 px-3 py-2.5 text-left text-sm font-semibold',
                        picked === null && 'border-navy-100 bg-white dark:border-navy-600 dark:bg-navy-800',
                        picked !== null && i === shuffled.answer && 'border-brand-400 bg-brand-50 dark:bg-brand-900/40',
                        picked === i && i !== shuffled.answer && 'border-red-300 bg-red-50 dark:bg-red-900/30',
                        picked !== null && i !== shuffled.answer && picked !== i && 'opacity-50'
                      )}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              )}
              {picked !== null && (
                <div className="mt-3 animate-fade-up">
                  <p className={cx('flex items-center gap-1 font-extrabold', picked === shuffled.answer ? 'text-brand-600' : 'text-red-600')}>
                    {picked === shuffled.answer ? <CheckCircle2 size={18} /> : <XCircle size={18} />} {picked === shuffled.answer ? 'Betul!' : 'Belum tepat'}
                  </p>
                  <p className="mt-1 text-sm">{active.explanation}</p>
                  {active.source && <p className="mt-1 text-xs font-semibold text-navy-400">📚 {active.source}</p>}
                  <button className="btn3d mt-3 w-full" onClick={resume}>
                    <Play size={18} /> Teruskan video
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="mx-auto mt-3 flex max-w-sm flex-wrap justify-center gap-1.5">
        {v.questions.map((q, i) => (
          <span key={q.id} className={cx('grid size-8 place-items-center rounded-full text-xs font-extrabold', answered[q.id] === 1 ? 'bg-brand-500 text-white' : answered[q.id] === 0 ? 'bg-red-400 text-white' : 'bg-navy-100 text-navy-400 dark:bg-navy-700')}>
            {i + 1}
          </span>
        ))}
      </div>
      {ended && (
        <div className="mx-auto mt-4 max-w-md">
          {allDone ? (
            <ResultPanel pct={(right / Math.max(1, total)) * 100} granted={granted} onRetry={restart} />
          ) : (
            <button className="btn3d w-full" onClick={restart}>
              <RotateCcw size={18} /> Tonton semula dan jawab semua soalan
            </button>
          )}
        </div>
      )}
      {v.analysisNote && (
        <p className="mx-auto mt-4 flex max-w-md gap-1.5 text-xs text-navy-400">
          <Info size={14} className="shrink-0" /> {v.analysisNote}
        </p>
      )}
      {safeUrl(v.videoUrl) && v.kind === 'youtube' && <p className="mt-2 text-center text-xs text-navy-400">Video dimainkan daripada YouTube.</p>}
    </div>
  );
}

function MiniBoard({ q, picked, onPick }: { q: InteractiveQuestion; picked: number | null; onPick: (i: number) => void }) {
  const pos = (x: number, y: number) => ({ left: `${50 + x * 24}%`, top: `${18 + (y + 1) * 22}%` });
  return (
    <div className="relative mx-auto mt-3 aspect-square w-full max-w-[260px] overflow-hidden rounded-3xl" style={{ background: 'repeating-linear-gradient(180deg,#1c3a5e 0 28px,#d4af37 28px 30px)' }}>
      <div className="absolute inset-x-0 top-0 h-6 bg-brand-700 text-center text-[10px] font-extrabold leading-6 tracking-widest text-gold-200">▲ KIBLAT</div>
      <div className="pointer-events-none absolute w-[18%] -translate-x-1/2 -translate-y-1/2" style={pos(0, 0)}>
        <Pawn type="imam" />
      </div>
      {q.board!.map((b, i) => {
        const isAns = i === q.answer;
        return (
          <button
            key={i}
            onClick={() => onPick(i)}
            disabled={picked !== null}
            className={cx(
              'absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] text-sm font-extrabold',
              picked === null && 'animate-pulse border-dashed border-white bg-white/20 text-white',
              picked !== null && isAns && 'border-brand-300 bg-brand-500 text-white',
              picked === i && !isAns && 'border-red-300 bg-red-500 text-white',
              picked !== null && !isAns && picked !== i && 'border-white/40 text-white/50'
            )}
            style={pos(b.x, b.y)}
            aria-label={q.options[i]}
          >
            {String.fromCharCode(65 + i)}
          </button>
        );
      })}
      <div className="absolute inset-x-0 bottom-0 bg-white/90 p-1.5 text-[10px] font-semibold text-navy-700">
        {q.options.map((o, i) => (
          <span key={i} className="mr-2 inline-block">
            <b>{String.fromCharCode(65 + i)}</b>: {o}
          </span>
        ))}
      </div>
    </div>
  );
}
