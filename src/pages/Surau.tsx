import { Link } from "react-router-dom";
import {
  CalendarDays,
  HandCoins,
  History,
  Info,
  Landmark,
  Megaphone,
  MessageSquareText,
  Users,
} from "lucide-react";
import { PageHeader, PendaftarBanner } from "../components/ui";
import { MosqueHero } from "../components/Illustrations";
import { PengurusanStrip } from "../components/CartaAJK";
import { useTable } from "../hooks/useTable";
import { qSingle } from "../services/content";
import type { MosqueInfo } from "../types";

const ITEMS = [
  {
    to: "/surau/pengumuman",
    t: "Pengumuman",
    d: "Makluman & program terkini",
    icon: Megaphone,
    c: ["#fca5a5", "#b91c1c"],
  },
  {
    to: "/surau/jadual-imam",
    t: "Jadual Imam",
    d: "Harian, mingguan & bulanan",
    icon: Users,
    c: ["#86efac", "#15803d"],
  },
  {
    to: "/surau/kalendar",
    t: "Kalendar Aktiviti",
    d: "Kuliah, program & sambutan",
    icon: CalendarDays,
    c: ["#fdba74", "#c2410c"],
  },
  {
    to: "/surau/kalendar?arkib=1",
    t: "Arkib Aktiviti",
    d: "Program yang pernah dijalankan",
    icon: History,
    c: ["#f9a8d4", "#be185d"],
  },
  {
    to: "/infak",
    t: "Jom Infak",
    d: "Bersama mengimarahkan surau",
    icon: HandCoins,
    c: ["#fcd34d", "#a16207"],
  },
  {
    to: "/aduan",
    t: "Aduan & Cadangan",
    d: "Suara jemaah untuk surau",
    icon: MessageSquareText,
    c: ["#93c5fd", "#1d4ed8"],
  },
  {
    to: "/surau/tentang",
    t: "Tentang Surau",
    d: "Visi, misi & carta organisasi AJK",
    icon: Info,
    c: ["#cbd5e1", "#334155"],
  },
];

export default function Surau() {
  const { rows } = useTable<MosqueInfo>(
    "mosque-info",
    qSingle("mosque_information"),
    { realtime: ["mosque_information"] },
  );
  return (
    <div>
      <PageHeader
        title="Surau Kita"
        subtitle="Surau Al-Mujahideen, Residensi Desa Satumas"
        icon={Landmark}
        back={false}
      />
      <div className="clay mb-5 overflow-hidden bg-gradient-to-br from-brand-600 to-navy-700 p-5! text-white">
        <div className="flex items-center gap-4">
          <div className="w-32 shrink-0 animate-float">
            <MosqueHero />
          </div>
          <p className="text-lg font-extrabold leading-snug">
            Mengimarahkan Surau,
            <br />
            Menyuburkan Ilmu,
            <br />
            <span className="text-gold-300">Membina Ummah.</span>
          </p>
        </div>
      </div>
      {rows[0]?.committee?.length ? (
        <PengurusanStrip list={rows[0].committee} />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        {ITEMS.map((i) => (
          <Link
            key={i.to}
            to={i.to}
            className="clay tilt press flex items-center gap-4 p-4"
          >
            <span
              className="icon3d"
              style={{
                width: 56,
                height: 56,
                ["--c1" as string]: i.c[0],
                ["--c2" as string]: i.c[1],
              }}
            >
              <i.icon size={27} />
            </span>
            <div>
              <p className="font-extrabold">{i.t}</p>
              <p className="text-sm text-navy-400 dark:text-navy-200">{i.d}</p>
            </div>
          </Link>
        ))}
      </div>
      <PendaftarBanner />
    </div>
  );
}
