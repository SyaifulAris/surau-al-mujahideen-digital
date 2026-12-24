import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  CalendarPlus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  History,
  MapPin,
  Share2,
} from "lucide-react";
import { DataStatus } from "../components/DataStatus";
import { EmptyState, PageHeader, Pill } from "../components/ui";
import { useTable } from "../hooks/useTable";
import { qEvents, qEventsPast } from "../services/content";
import type { EventItem } from "../types";
import {
  BULAN,
  dowOf,
  format12,
  formatTarikh,
  HARI,
  parseKey,
  todayKey,
} from "../utils/date";
import { buildIcs, downloadFile } from "../utils/ics";
import { cx, FB_SURAU, isFacebook, safeUrl } from "../utils/misc";
import { APP_URL, shareWhatsApp } from "../utils/share";

export const KATEGORI_AKTIVITI = [
  "Kuliah agama",
  "Majlis ilmu",
  "Program komuniti",
  "Aktiviti kanak-kanak",
  "Program Ramadan",
  "Hari kebesaran Islam",
  "Majlis doa & tahlil",
  "Sukan & riadah",
  "Gotong-royong",
  "Program kebajikan",
  "Mesyuarat & pengurusan",
  "Penambahbaikan surau",
];

const EMOJI: Record<string, string> = {
  "Kuliah agama": "📖",
  "Majlis ilmu": "📚",
  "Program komuniti": "🤝",
  "Aktiviti kanak-kanak": "🧒",
  "Program Ramadan": "🌙",
  "Hari kebesaran Islam": "🕌",
  "Majlis doa & tahlil": "🤲",
  "Sukan & riadah": "🏸",
  "Gotong-royong": "🧹",
  "Program kebajikan": "🍲",
  "Mesyuarat & pengurusan": "🗂️",
  "Penambahbaikan surau": "🛠️",
};

export default function Kalendar() {
  const [sp, setSp] = useSearchParams();
  const arkib = sp.has("arkib");
  const setArkib = (v: boolean) =>
    setSp(v ? { arkib: "1" } : {}, { replace: true });
  const today = todayKey();
  const t = parseKey(today);
  const [ym, setYm] = useState({ y: t.y, m: t.m });
  const [sel, setSel] = useState<string | null>(null);
  const from = `${ym.y}-${String(ym.m).padStart(2, "0")}-01`;
  const lastDay = new Date(Date.UTC(ym.y, ym.m, 0)).getUTCDate();
  const to = `${ym.y}-${String(ym.m).padStart(2, "0")}-${lastDay}`;
  const month = useTable<EventItem>(`events-${from}`, qEvents(from, to), {
    realtime: ["events"],
  });
  const upcoming = useTable<EventItem>("events-upcoming", qEvents(today), {
    realtime: ["events"],
  });

  const cells = useMemo(() => {
    const first = dowOf(from);
    const lead = (first + 6) % 7; // mula Isnin
    const arr: (string | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= lastDay; d++)
      arr.push(
        `${ym.y}-${String(ym.m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
      );
    while (arr.length % 7) arr.push(null);
    return arr;
  }, [from, lastDay, ym]);

  const on = (d: string) =>
    month.rows.filter(
      (e) => e.start_date <= d && (e.end_date || e.start_date) >= d,
    );
  const list = sel ? on(sel) : upcoming.rows.slice(0, 20);
  const move = (n: number) => {
    const d = new Date(Date.UTC(ym.y, ym.m - 1 + n, 1));
    setYm({ y: d.getUTCFullYear(), m: d.getUTCMonth() + 1 });
    setSel(null);
  };

  return (
    <div>
      <PageHeader
        title="Kalendar Aktiviti"
        subtitle="Program & majlis ilmu surau"
        icon={CalendarDays}
        c={["#fdba74", "#c2410c"]}
        right={
          !arkib &&
          upcoming.rows.length > 0 && (
            <button
              className="btn3d ghost sm"
              onClick={() =>
                downloadFile(
                  "aktiviti-surau-al-mujahideen.ics",
                  buildIcs(upcoming.rows),
                  "text/calendar",
                )
              }
              title="Eksport semua ke kalendar"
            >
              <Download size={17} />
            </button>
          )
        }
      />
      <div
        className="clay-inset mb-4 grid grid-cols-2 gap-1 p-1"
        role="tablist"
        aria-label="Paparan kalendar"
      >
        {[
          { v: false, t: "Kalendar", I: CalendarDays },
          { v: true, t: "Arkib aktiviti", I: History },
        ].map(({ v, t: label, I }) => (
          <button
            key={label}
            role="tab"
            aria-selected={arkib === v}
            onClick={() => setArkib(v)}
            className={cx(
              "press flex items-center justify-center gap-1.5 rounded-xl py-2 text-sm font-extrabold",
              arkib === v
                ? "bg-white text-orange-700 shadow-sm dark:bg-navy-700 dark:text-orange-200"
                : "text-navy-400 dark:text-navy-200",
            )}
          >
            <I size={16} /> {label}
          </button>
        ))}
      </div>
      {arkib ? (
        <Arkib today={today} />
      ) : (
        <>
          <div className="clay p-4">
            <div className="mb-3 flex items-center justify-between">
              <button
                className="btn3d ghost sm"
                onClick={() => move(-1)}
                aria-label="Bulan sebelum"
              >
                <ChevronLeft size={18} />
              </button>
              <p className="font-extrabold">
                {BULAN[ym.m - 1]} {ym.y}
              </p>
              <button
                className="btn3d ghost sm"
                onClick={() => move(1)}
                aria-label="Bulan seterusnya"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-navy-400">
              {["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Ahd"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {cells.map((d, i) => {
                if (!d) return <span key={i} />;
                const ev = on(d);
                const isT = d === today;
                return (
                  <button
                    key={d}
                    onClick={() => setSel(sel === d ? null : d)}
                    className={cx(
                      "press relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm font-bold",
                      sel === d
                        ? "bg-brand-600 text-white"
                        : isT
                          ? "bg-gold-200 text-navy-800"
                          : "clay-inset",
                      dowOf(d) === 5 && sel !== d && !isT && "text-brand-600",
                    )}
                    aria-label={`${formatTarikh(d)}${ev.length ? `, ${ev.length} aktiviti` : ""}`}
                  >
                    {parseKey(d).d}
                    {ev.length > 0 && (
                      <span
                        className={cx(
                          "absolute bottom-1 size-1.5 rounded-full",
                          sel === d ? "bg-white" : "bg-orange-500",
                        )}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <h2 className="mb-2 mt-5 text-lg font-extrabold">
            {sel
              ? `Aktiviti ${formatTarikh(sel, { hari: true })}`
              : "Program akan datang"}
          </h2>
          <div className="grid gap-3">
            {list.map((e) => (
              <EventCard key={e.id} e={e} />
            ))}
          </div>
          {!list.length && (
            <EmptyState
              icon={CalendarDays}
              title={
                sel
                  ? "Tiada aktiviti pada tarikh ini"
                  : "Belum ada program akan datang"
              }
              text="Aktiviti diterbitkan oleh wakil surau melalui Login Pendaftar."
            />
          )}
          <DataStatus
            status={upcoming.status}
            updatedAt={upcoming.updatedAt}
            onRetry={upcoming.reload}
          />
        </>
      )}
    </div>
  );
}

/** Arkib: senarai aktiviti yang pernah dijalankan, dikumpul mengikut tahun */
function Arkib({ today }: { today: string }) {
  const past = useTable<EventItem>("events-past", qEventsPast(today), {
    realtime: ["events"],
  });
  const [kat, setKat] = useState<string | null>(null);
  const kategori = useMemo(
    () => [...new Set(past.rows.map((e) => e.category))],
    [past.rows],
  );
  const rows = kat ? past.rows.filter((e) => e.category === kat) : past.rows;
  const ikutTahun = useMemo(() => {
    const m = new Map<number, EventItem[]>();
    for (const e of rows) {
      const y = parseKey(e.start_date).y;
      m.set(y, [...(m.get(y) || []), e]);
    }
    return [...m.entries()];
  }, [rows]);
  return (
    <div>
      <div className="clay mb-4 bg-gradient-to-br from-orange-50 to-gold-50 p-4! dark:from-navy-800 dark:to-navy-800">
        <p className="flex items-center gap-2 font-extrabold">
          <History size={19} className="text-orange-600" /> Aktiviti yang pernah
          dijalankan
        </p>
        <p className="mt-1 text-sm text-navy-500 dark:text-navy-100">
          {past.rows.length
            ? `${past.rows.length} program & detik bersejarah surau, terbaru dahulu.`
            : "Rekod program surau yang telah berlangsung."}{" "}
          Ketik pautan untuk melihat gambar & video di Facebook surau.
        </p>
        {kategori.length > 1 && (
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            <button
              onClick={() => setKat(null)}
              className={cx(
                "chip press shrink-0",
                !kat
                  ? "bg-orange-600 text-white"
                  : "bg-white text-navy-600 dark:bg-navy-700 dark:text-navy-50",
              )}
            >
              Semua
            </button>
            {kategori.map((k) => (
              <button
                key={k}
                onClick={() => setKat(kat === k ? null : k)}
                className={cx(
                  "chip press shrink-0",
                  kat === k
                    ? "bg-orange-600 text-white"
                    : "bg-white text-navy-600 dark:bg-navy-700 dark:text-navy-50",
                )}
              >
                {EMOJI[k] || "🗓"} {k}
              </button>
            ))}
          </div>
        )}
      </div>
      {ikutTahun.map(([y, list]) => (
        <section key={y} className="mb-5">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-extrabold">
            <span className="rounded-full bg-orange-600 px-3 py-0.5 text-sm text-white">
              {y}
            </span>
            <span className="text-sm font-bold text-navy-400">
              {list.length} aktiviti
            </span>
          </h2>
          <ol className="relative grid gap-3 border-l-2 border-dashed border-orange-200 pl-4 dark:border-navy-600">
            {list.map((e) => (
              <ArkibCard key={e.id} e={e} />
            ))}
          </ol>
        </section>
      ))}
      {past.status !== "loading" && !rows.length && (
        <EmptyState
          icon={History}
          title="Belum ada rekod aktiviti"
          text="Aktiviti yang telah berlangsung akan dipaparkan di sini."
        />
      )}
      <a
        href={FB_SURAU}
        target="_blank"
        rel="noopener noreferrer"
        className="clay press mt-2 flex items-center gap-3 p-4"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#1877F2] text-xl font-black text-white">
          f
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold">Ikuti Facebook surau</span>
          <span className="block text-sm text-navy-400 dark:text-navy-200">
            Gambar, video & hebahan program terkini
          </span>
        </span>
        <ExternalLink size={18} className="text-navy-400" />
      </a>
      <DataStatus
        status={past.status}
        updatedAt={past.updatedAt}
        onRetry={past.reload}
      />
    </div>
  );
}

function ArkibCard({ e }: { e: EventItem }) {
  const [buka, setBuka] = useState(false);
  const link = safeUrl(e.link_url);
  const k = parseKey(e.start_date);
  const tamat =
    e.end_date && e.end_date !== e.start_date ? parseKey(e.end_date) : null;
  const panjang = (e.description?.length || 0) > 140;
  return (
    <li className="clay relative p-4!">
      <span
        className="absolute -left-[27px] top-5 grid size-5 place-items-center rounded-full bg-orange-500 text-[10px] ring-4 ring-orange-100 dark:ring-navy-800"
        aria-hidden
      />
      <div className="flex items-start gap-3">
        <span className="text-2xl leading-none" aria-hidden>
          {EMOJI[e.category] || "🗓"}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-orange-700 dark:text-orange-200">
            {k.d} {BULAN[k.m - 1]} {k.y}
            {tamat && ` – ${tamat.d} ${BULAN[tamat.m - 1]} ${tamat.y}`}
            {e.start_time && ` · ${format12(e.start_time)}`}
          </p>
          <p className="mt-0.5 font-extrabold leading-snug">{e.title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-navy-500 dark:text-navy-100">
            <Pill tone="gold">{e.category}</Pill>
            {e.location && e.location !== "Surau Al-Mujahideen" && (
              <span className="flex items-center gap-1">
                <MapPin size={13} /> {e.location}
              </span>
            )}
          </div>
          {e.description && (
            <p
              className={cx(
                "mt-2 whitespace-pre-line text-sm text-navy-600 dark:text-navy-100",
                panjang && !buka && "line-clamp-3",
              )}
            >
              {e.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {panjang && (
              <button
                className="press flex items-center gap-1 text-xs font-bold text-brand-600 dark:text-brand-200"
                onClick={() => setBuka(!buka)}
                aria-expanded={buka}
              >
                {buka ? "Ringkaskan" : "Baca lagi"}{" "}
                <ChevronDown
                  size={14}
                  className={cx("transition", buka && "rotate-180")}
                />
              </button>
            )}
            {link && (
              <a
                className="btn3d ghost sm ml-auto"
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isFacebook(link) ? "Lihat di Facebook" : "Pautan"}{" "}
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function EventCard({ e }: { e: EventItem }) {
  const poster = safeUrl(e.poster_url);
  const link = safeUrl(e.link_url);
  const share = `🗓 *${e.title}*\n${formatTarikh(e.start_date, { hari: true })}${e.start_time ? `, ${format12(e.start_time)}` : ""}\n📍 ${e.location || "Surau Al-Mujahideen"}\n${e.description || ""}\n\n— Surau Al-Mujahideen Digital\n${APP_URL()}`;
  return (
    <article className="clay overflow-hidden p-0!">
      {poster && (
        <img
          src={poster}
          alt={`Poster ${e.title}`}
          loading="lazy"
          className="max-h-96 w-full bg-navy-50 object-contain dark:bg-navy-800"
        />
      )}
      <div className="flex gap-3 p-4">
        <div className="flex w-14 shrink-0 flex-col items-center rounded-2xl bg-orange-100 py-2 text-orange-700 dark:bg-orange-900/30 dark:text-orange-200">
          <span className="text-xl font-extrabold leading-none">
            {parseKey(e.start_date).d}
          </span>
          <span className="text-[11px] font-bold uppercase">
            {BULAN[parseKey(e.start_date).m - 1].slice(0, 3)}
          </span>
          <span className="text-[10px]">
            {HARI[dowOf(e.start_date)].slice(0, 3)}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <Pill tone="gold">{e.category}</Pill>
          <p className="mt-1 font-extrabold leading-snug">{e.title}</p>
          <div className="mt-1 flex flex-wrap gap-x-3 text-sm text-navy-500 dark:text-navy-100">
            {e.start_time && (
              <span className="flex items-center gap-1">
                <Clock size={14} /> {format12(e.start_time)}
                {e.end_time ? ` – ${format12(e.end_time)}` : ""}
              </span>
            )}
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {e.location || "Surau Al-Mujahideen"}
            </span>
          </div>
          {e.description && (
            <p className="mt-1 whitespace-pre-line text-sm text-navy-500 dark:text-navy-100">
              {e.description}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              className="btn3d sm"
              onClick={() =>
                downloadFile(
                  `${e.title.replace(/[^\w\s-]/g, "").slice(0, 40) || "aktiviti"}.ics`,
                  buildIcs([e]),
                  "text/calendar",
                )
              }
            >
              <CalendarPlus size={16} /> Simpan ke kalendar
            </button>
            <button
              className="btn3d sm"
              style={{
                ["--b" as string]: "#25D366",
                ["--bs" as string]: "#128C7E",
              }}
              onClick={() => shareWhatsApp(share)}
            >
              <Share2 size={16} /> WhatsApp
            </button>
            {link && (
              <a
                className="btn3d ghost sm"
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pautan
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
