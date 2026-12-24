import {
  Building2,
  Eye,
  Info,
  Mail,
  MapPin,
  Phone,
  Target,
  Users,
  Image as ImageIcon,
  History,
  ExternalLink,
  CalendarClock,
} from "lucide-react";
import { LogoPair } from "../components/Logos";
import { DataStatus } from "../components/DataStatus";
import { Card, PageHeader } from "../components/ui";
import { useTable } from "../hooks/useTable";
import { qSingle } from "../services/content";
import type { MosqueInfo } from "../types";
import { FB_SURAU, safeUrl } from "../utils/misc";
import { CartaAJK } from "../components/CartaAJK";
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const PH = ({
  children = "Maklumat belum dibekalkan oleh pihak surau.",
}: {
  children?: string;
}) => (
  <p className="rounded-xl bg-gold-50 px-3 py-2 text-sm italic text-gold-700 dark:bg-gold-700/20 dark:text-gold-200">
    ⏳ {children}
  </p>
);
export const EMAIL_RASMI = "surau.almujahideen@gmail.com";
const MAPS_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Surau Al-Mujahideen Residensi Desa Satumas Kuala Lumpur");

export default function Tentang() {
  const { rows, status, updatedAt, reload } = useTable<MosqueInfo>(
    "mosque-info",
    qSingle("mosque_information"),
    { realtime: ["mosque_information"] },
  );
  const m = rows[0];
  const loc = useLocation();
  const cartaRef = useRef<HTMLDivElement>(null);
  const adaAjk = !!m?.committee?.length;
  useEffect(() => {
    if (adaAjk && new URLSearchParams(loc.search).has("ajk"))
      setTimeout(
        () =>
          cartaRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          }),
        150,
      );
  }, [adaAjk, loc.search]);
  const maps = safeUrl(m?.maps_url) || MAPS_SEARCH;
  return (
    <div>
      <PageHeader
        title="Tentang Surau"
        icon={Info}
        c={["#cbd5e1", "#334155"]}
      />
      <Card className="mb-4 flex flex-col items-center text-center">
        <LogoPair />
        <h2 className="mt-3 text-2xl font-extrabold text-brand-700 dark:text-brand-100">
          {m?.name || "Surau Al-Mujahideen"}
        </h2>
        <p className="flex items-center gap-1 text-sm font-semibold text-navy-400">
          <MapPin size={15} />{" "}
          {m?.address || "Residensi Desa Satumas, Kuala Lumpur"}
        </p>
        {!m?.address && (
          <p className="mt-1 text-xs text-navy-400">
            Alamat penuh belum disahkan.
          </p>
        )}
        <p className="mt-2 italic text-navy-500">
          Mengimarahkan Surau, Menyuburkan Ilmu, Membina Ummah.
        </p>
      </Card>
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <div className="clay relative overflow-hidden bg-gradient-to-br from-brand-600 to-navy-700 p-5! text-white">
          <p className="mb-2 flex items-center gap-2 font-extrabold text-gold-200">
            <Eye size={19} /> Visi
          </p>
          {m?.vision ? (
            <p className="text-lg font-bold leading-snug">“{m.vision}”</p>
          ) : (
            <PH />
          )}
          <span
            className="pointer-events-none absolute -bottom-6 -right-4 text-8xl opacity-10"
            aria-hidden
          >
            🕌
          </span>
        </div>
        <Section icon={Target} t="Misi">
          {m?.mission ? (
            <ol className="grid gap-2 text-sm">
              {m.mission
                .split(/\n+/)
                .map((x) => x.replace(/^\s*(\d+[.)]|[-•])\s*/, "").trim())
                .filter(Boolean)
                .map((x, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-xs font-extrabold text-gold-700 dark:bg-gold-700/30 dark:text-gold-100">
                      {i + 1}
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
            </ol>
          ) : (
            <PH />
          )}
        </Section>
      </div>
      <div ref={cartaRef} className="scroll-mt-4">
        <Section
          icon={Users}
          t="Carta Organisasi AJK Surau 2024–2027"
          className="mb-4"
        >
          {m?.committee?.length ? (
            <CartaAJK list={m.committee} />
          ) : (
            <PH>Senarai jawatankuasa belum dibekalkan.</PH>
          )}
        </Section>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Section icon={History} t="Sejarah penubuhan">
          {m?.history ? (
            <p className="whitespace-pre-line text-sm">{m.history}</p>
          ) : (
            <PH />
          )}
        </Section>
        <Section icon={Building2} t="Kemudahan">
          {m?.facilities?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {m.facilities.map((f) => (
                <span
                  key={f}
                  className="chip bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-100"
                >
                  {f}
                </span>
              ))}
            </div>
          ) : (
            <PH />
          )}
        </Section>
        <Section icon={Info} t="Aktiviti surau">
          {m?.activities?.length ? (
            <ul className="list-disc space-y-0.5 pl-5 text-sm">
              {m.activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          ) : (
            <PH>Lihat Kalendar Aktiviti untuk program terkini.</PH>
          )}
          <Link to="/surau/kalendar?arkib=1" className="btn3d gold sm mt-3">
            <CalendarClock size={16} /> Arkib aktiviti yang pernah dijalankan
          </Link>
        </Section>
      </div>
      <Section icon={ImageIcon} t="Galeri" className="mt-4">
        {m?.gallery?.length ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {m.gallery
              .map((g) => safeUrl(g))
              .filter(Boolean)
              .map((g) => (
                <img
                  key={g!}
                  src={g!}
                  loading="lazy"
                  alt="Galeri surau"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              ))}
          </div>
        ) : (
          <PH>Galeri gambar belum dimuat naik.</PH>
        )}
      </Section>
      <Section icon={Phone} t="Hubungi kami" className="mt-4">
        <div className="flex flex-wrap gap-2">
          <a className="btn3d sm" href={`mailto:${m?.email || EMAIL_RASMI}`}>
            <Mail size={16} /> {m?.email || EMAIL_RASMI}
          </a>
          {m?.phone && (
            <a
              className="btn3d navy sm"
              href={`tel:${m.phone.replace(/\s/g, "")}`}
            >
              <Phone size={16} /> {m.phone}
            </a>
          )}
          <a
            className="btn3d gold sm"
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={16} /> Google Maps <ExternalLink size={14} />
          </a>
          <a
            className="btn3d sm"
            style={{
              ["--b" as string]: "#1877F2",
              ["--bs" as string]: "#0f5bbd",
            }}
            href={FB_SURAU}
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook surau <ExternalLink size={14} />
          </a>
        </div>
        {!m?.maps_url && (
          <p className="mt-2 text-xs text-navy-400">
            Pautan peta ialah carian Google Maps — pentadbir boleh menetapkan
            pautan lokasi tepat.
          </p>
        )}
      </Section>
      <DataStatus status={status} updatedAt={updatedAt} onRetry={reload} />
    </div>
  );
}

function Section({
  icon: I,
  t,
  children,
  className,
}: {
  icon: typeof Info;
  t: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <p className="mb-2 flex items-center gap-2 font-extrabold">
        <I size={19} className="text-brand-500" /> {t}
      </p>
      {children}
    </Card>
  );
}
