import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Clock, Pencil, Plus, Trash2 } from 'lucide-react';
import { supabase } from '../services/supabase';
import { useToast } from '../components/Feedback';
import { Modal } from '../components/ui';
import { ResourceManager, type ResourceConfig } from './ResourceManager';
import { FieldInput } from './fields';
import { youtubeId } from '../utils/misc';

const CFG: ResourceConfig = {
  table: 'interactive_videos',
  title: 'Video Interaktif',
  singular: 'video',
  workflow: 'religious',
  order: { column: 'created_at' },
  searchKeys: ['title', 'description', 'category'],
  note: (
    <>
      Muat naik video besar ke <b>YouTube</b> (boleh "Unlisted") atau Supabase Storage, kemudian tampal pautannya. Jangan simpan video besar dalam GitHub. <b>Pastikan kebenaran jemaah dan ibu bapa diperoleh</b> sebelum menerbitkan video yang memaparkan mereka — sistem tidak membenarkan penerbitan tanpa pengesahan ini.
    </>
  ),
  defaults: { category: 'Solat', consent_confirmed: false, status: 'draft' },
  fields: [
    { key: 'title', label: 'Tajuk', type: 'text', required: true },
    { key: 'video_url', label: 'Pautan video (YouTube atau fail .mp4 https)', type: 'url', required: true },
    { key: 'category', label: 'Kategori pembelajaran', type: 'text', half: true },
    { key: 'poster_url', label: 'Gambar muka depan', type: 'image', folder: 'video' },
    { key: 'description', label: 'Penerangan', type: 'textarea' },
    { key: 'consent_confirmed', label: 'Kebenaran penerbitan', type: 'checkbox', help: 'Saya mengesahkan kebenaran telah diperoleh daripada semua individu (dan ibu bapa bagi kanak-kanak) dalam video ini' }
  ],
  primary: (r) => String(r.title ?? ''),
  validate: (r) => (r.status === 'published' && !r.consent_confirmed ? 'Sahkan kebenaran penerbitan sebelum menerbitkan video.' : null)
};

interface Q {
  id?: string;
  video_id: string;
  time_seconds: number | null;
  question: string;
  options: string[];
  answer_index: number;
  explanation: string | null;
  source: string | null;
}

export function VideoManager() {
  const [sel, setSel] = useState<{ id: string; title: string; video_url: string } | null>(null);
  const [videos, setVideos] = useState<{ id: string; title: string; video_url: string }[]>([]);
  useEffect(() => {
    supabase!.from('interactive_videos').select('id,title,video_url').order('created_at', { ascending: false }).then(({ data }) => setVideos(data || []));
  }, [sel]);
  if (sel) return <Questions v={sel} onBack={() => setSel(null)} />;
  return (
    <div>
      <ResourceManager cfg={CFG} />
      {videos.length > 0 && (
        <div className="clay mt-6 p-4">
          <p className="mb-2 font-extrabold">❓ Tetapkan soalan & cap masa</p>
          <div className="grid gap-2">
            {videos.map((v) => (
              <button key={v.id} className="btn3d ghost justify-start" onClick={() => setSel(v)}>
                <Clock size={16} /> {v.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Questions({ v, onBack }: { v: { id: string; title: string; video_url: string }; onBack: () => void }) {
  const [qs, setQs] = useState<Q[]>([]);
  const [edit, setEdit] = useState<Q | null>(null);
  const vref = useRef<HTMLVideoElement>(null);
  const toast = useToast();
  const yt = youtubeId(v.video_url);
  const load = useCallback(async () => {
    const { data } = await supabase!.from('interactive_video_questions').select('*').eq('video_id', v.id).order('time_seconds');
    setQs((data as Q[]) || []);
  }, [v.id]);
  useEffect(() => {
    load();
  }, [load]);
  const save = async () => {
    if (!edit) return;
    const opts = edit.options.map((o) => o.trim()).filter(Boolean);
    if (edit.time_seconds == null || edit.question.trim().length < 5 || opts.length < 2 || edit.answer_index >= opts.length) return toast('Lengkapkan cap masa, soalan, sekurang-kurangnya 2 pilihan dan jawapan betul.', 'warn');
    const body = { ...edit, options: opts, question: edit.question.trim() };
    const res = edit.id ? await supabase!.from('interactive_video_questions').update(body).eq('id', edit.id) : await supabase!.from('interactive_video_questions').insert(body);
    if (res.error) return toast(res.error.message, 'warn');
    setEdit(null);
    load();
  };
  return (
    <div>
      <button className="btn3d ghost sm mb-3" onClick={onBack}>
        <ArrowLeft size={16} /> Kembali
      </button>
      <h1 className="text-2xl font-extrabold">Soalan: {v.title}</h1>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <div className="clay p-3">
          {yt ? (
            <iframe className="aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={v.title} allowFullScreen />
          ) : (
            <video ref={vref} src={v.video_url} controls className="max-h-[60vh] w-full rounded-2xl bg-black" />
          )}
          <p className="mt-2 text-xs text-navy-400">{yt ? 'Main video, catat saat yang sesuai dan masukkan cap masa secara manual.' : 'Jeda video pada saat yang sesuai, kemudian tekan "Guna masa semasa" dalam borang soalan.'}</p>
        </div>
        <div>
          <button className="btn3d mb-3" onClick={() => setEdit({ video_id: v.id, time_seconds: vref.current ? Math.round(vref.current.currentTime * 10) / 10 : null, question: '', options: ['', '', '', ''], answer_index: 0, explanation: '', source: '' })}>
            <Plus size={16} /> Tambah soalan
          </button>
          <div className="grid gap-2">
            {qs.map((q) => (
              <div key={q.id} className="clay flex items-center gap-2 p-3">
                <span className="chip bg-red-100 text-red-700">{q.time_seconds}s</span>
                <span className="flex-1 text-sm font-semibold">{q.question}</span>
                <button className="btn3d ghost sm" onClick={() => setEdit(q)} aria-label="Edit">
                  <Pencil size={15} />
                </button>
                <button
                  className="btn3d red sm"
                  aria-label="Padam"
                  onClick={async () => {
                    if (!confirm('Padam soalan ini?')) return;
                    await supabase!.from('interactive_video_questions').delete().eq('id', q.id!);
                    load();
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {!qs.length && <p className="text-sm text-navy-400">Belum ada soalan.</p>}
          </div>
        </div>
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Soalan video" wide>
        {edit && (
          <div className="grid gap-3">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="label">Cap masa (saat)</label>
                <input type="number" step="0.1" min="0" className="input" value={edit.time_seconds ?? ''} onChange={(e) => setEdit({ ...edit, time_seconds: e.target.value === '' ? null : Number(e.target.value) })} />
              </div>
              {!yt && (
                <button type="button" className="btn3d ghost sm" onClick={() => setEdit({ ...edit, time_seconds: Math.round((vref.current?.currentTime || 0) * 10) / 10 })}>
                  <Clock size={15} /> Guna masa semasa
                </button>
              )}
            </div>
            <div>
              <label className="label">Soalan</label>
              <textarea className="input" rows={3} value={edit.question} onChange={(e) => setEdit({ ...edit, question: e.target.value })} />
            </div>
            <div>
              <label className="label">Pilihan jawapan</label>
              <FieldInput f={{ key: 'options', label: '', type: 'options', answerKey: 'answer_index' }} value={edit.options} onChange={(o) => setEdit({ ...edit, options: o as string[] })} rec={edit as unknown as Record<string, unknown>} setRec={(r) => setEdit(r as unknown as Q)} />
            </div>
            <div>
              <label className="label">Penerangan jawapan</label>
              <textarea className="input" rows={3} value={edit.explanation || ''} onChange={(e) => setEdit({ ...edit, explanation: e.target.value })} />
            </div>
            <div>
              <label className="label">Sumber rujukan</label>
              <input className="input" value={edit.source || ''} onChange={(e) => setEdit({ ...edit, source: e.target.value })} />
            </div>
            <button className="btn3d" onClick={save}>
              Simpan soalan
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
