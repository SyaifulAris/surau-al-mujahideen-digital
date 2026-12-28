import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout, PageLoading } from './layouts/AppLayout';
import { SettingsProvider } from './hooks/useSettings';
import { ProgressProvider } from './hooks/useProgress';
import { AuthProvider } from './hooks/useAuth';
import { ToastProvider } from './components/Feedback';
import Home from './pages/Home';

const L = lazy;

const WaktuSolat = L(() => import('./pages/WaktuSolat'));
const Ilmu = L(() => import('./pages/Ilmu'));
const PanduanSolat = L(() => import('./pages/PanduanSolat'));
const PanduanTopik = L(() => import('./pages/PanduanTopik'));
const BacaanSolat = L(() => import('./pages/BacaanSolat'));
const Fiqh = L(() => import('./pages/Fiqh'));
const Hadis40 = L(() => import('./pages/Hadis40'));
const HadisDetail = L(() => import('./pages/HadisDetail'));
const ZikirDoa = L(() => import('./pages/ZikirDoa'));
const SurahPilihan = L(() => import('./pages/SurahPilihan'));
const DoaPilihan = L(() => import('./pages/DoaPilihan'));
const Tahlil = L(() => import('./pages/Tahlil'));
const SolatSunat = L(() => import('./pages/SolatSunat'));
const SolatSunatDetail = L(() => import('./pages/SolatSunatDetail'));
const Puasa = L(() => import('./pages/Puasa'));
const QurbanHaji = L(() => import('./pages/QurbanHaji'));
const Kiblat = L(() => import('./pages/Kiblat'));
const TarikhPenting = L(() => import('./pages/TarikhPenting'));
const Tasbih = L(() => import('./pages/Tasbih'));
const Permainan = L(() => import('./pages/Permainan'));
const Pencapaian = L(() => import('./pages/Pencapaian'));
const Surau = L(() => import('./pages/Surau'));
const Pengumuman = L(() => import('./pages/Pengumuman'));
const JadualImam = L(() => import('./pages/JadualImam'));
const Kalendar = L(() => import('./pages/Kalendar'));
const Tentang = L(() => import('./pages/Tentang'));
const Infak = L(() => import('./pages/Infak'));
const Zakat = L(() => import('./pages/Zakat'));
const Aduan = L(() => import('./pages/Aduan'));
const Lagi = L(() => import('./pages/Lagi'));
const Tetapan = L(() => import('./pages/Tetapan'));
const Pasang = L(() => import('./pages/Pasang'));
const GameSaf = L(() => import('./games/SafGame'));
const GameSusun = L(() => import('./games/SusunGame'));
const GameSenario = L(() => import('./games/SenarioGame'));
const GamePadan = L(() => import('./games/PadanGame'));
const GameTekaHadis = L(() => import('./games/TekaHadisGame'));
const GameKuiz = L(() => import('./games/KuizHarian'));
const GameDetektif = L(() => import('./games/DetektifGame'));
const GameMemori = L(() => import('./games/MemoriGame'));
const GameMisi = L(() => import('./games/MisiAnakSoleh'));
const VideoKuiz = L(() => import('./games/VideoKuiz'));
const AdminApp = L(() => import('./admin/AdminApp'));
const Tajwid = L(() => import('./pages/Tajwid'));
const Quran = L(() => import('./pages/Quran'));
const QuranSurah = L(() => import('./pages/QuranSurah'));
const QuranAyat = L(() => import('./pages/QuranAyat'));
const GameSirah = L(() => import('./games/JejakSirah'));
const TajwidDetail = L(() => import('./pages/TajwidDetail'));
const TajwidKuiz = L(() => import('./pages/TajwidKuiz'));

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <ProgressProvider>
          <ToastProvider>
            <HashRouter>
              <Routes>
                <Route path="/admin/*" element={<Suspense fallback={<PageLoading />}><AdminApp /></Suspense>} />
                <Route element={<AppLayout />}>
                  <Route index element={<Home />} />
                  <Route path="waktu-solat" element={<WaktuSolat />} />
                  <Route path="kiblat" element={<Kiblat />} />
                  <Route path="tarikh-penting" element={<TarikhPenting />} />
                  <Route path="ilmu" element={<Ilmu />} />
                  <Route path="ilmu/panduan-solat" element={<PanduanSolat />} />
                  <Route path="ilmu/panduan-solat/:id" element={<PanduanTopik />} />
                  <Route path="ilmu/bacaan-solat" element={<BacaanSolat />} />
                  <Route path="ilmu/fiqh" element={<Fiqh />} />
                  <Route path="ilmu/hadis-40" element={<Hadis40 />} />
                  <Route path="ilmu/hadis-40/:no" element={<HadisDetail />} />
                  <Route path="ilmu/zikir-doa" element={<ZikirDoa />} />
                  <Route path="ilmu/surah-pilihan" element={<SurahPilihan />} />
                  <Route path="ilmu/doa-pilihan" element={<DoaPilihan />} />
                  <Route path="ilmu/tahlil" element={<Tahlil />} />
                  <Route path="ilmu/solat-sunat" element={<SolatSunat />} />
                  <Route path="ilmu/solat-sunat/:id" element={<SolatSunatDetail />} />
                  <Route path="ilmu/puasa" element={<Puasa />} />
                  <Route path="ilmu/qurban-haji" element={<QurbanHaji />} />
                  <Route path="ilmu/tasbih" element={<Tasbih />} />
                  <Route path="ilmu/quran" element={<Quran />} />
                  <Route path="ilmu/quran/ayat/:id" element={<QuranAyat />} />
                  <Route path="ilmu/quran/:no" element={<QuranSurah />} />
                  <Route path="ilmu/tajwid" element={<Tajwid />} />
                  <Route path="ilmu/tajwid/kuiz" element={<TajwidKuiz />} />
                  <Route path="ilmu/tajwid/:id" element={<TajwidDetail />} />
                  <Route path="permainan" element={<Permainan />} />
                  <Route path="permainan/saf" element={<GameSaf />} />
                  <Route path="permainan/wuduk" element={<GameSusun mode="wuduk" />} />
                  <Route path="permainan/solat" element={<GameSusun mode="solat" />} />
                  <Route path="permainan/senario" element={<GameSenario />} />
                  <Route path="permainan/padan" element={<GamePadan />} />
                  <Route path="permainan/teka-hadis" element={<GameTekaHadis />} />
                  <Route path="permainan/kuiz" element={<GameKuiz />} />
                  <Route path="permainan/detektif" element={<GameDetektif />} />
                  <Route path="permainan/memori" element={<GameMemori />} />
                  <Route path="permainan/misi" element={<GameMisi />} />
                  <Route path="permainan/sirah" element={<GameSirah />} />
                  <Route path="permainan/video" element={<VideoKuiz />} />
                  <Route path="permainan/video/:id" element={<VideoKuiz />} />
                  <Route path="pencapaian" element={<Pencapaian />} />
                  <Route path="surau" element={<Surau />} />
                  <Route path="surau/pengumuman" element={<Pengumuman />} />
                  <Route path="surau/jadual-imam" element={<JadualImam />} />
                  <Route path="surau/kalendar" element={<Kalendar />} />
                  <Route path="surau/tentang" element={<Tentang />} />
                  <Route path="infak" element={<Infak />} />
                  <Route path="zakat" element={<Zakat />} />
                  <Route path="aduan" element={<Aduan />} />
                  <Route path="lagi" element={<Lagi />} />
                  <Route path="tetapan" element={<Tetapan />} />
                  <Route path="pasang" element={<Pasang />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </HashRouter>
          </ToastProvider>
        </ProgressProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
