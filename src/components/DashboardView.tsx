import React, {useState} from 'react';
import {motion} from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Frown,
  Globe,
  Hash,
  Meh,
  Newspaper,
  Radio,
  ShieldAlert,
  Smile,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  CRISIS_ALERTS_DATA,
  CRISIS_TIMELINE_DATA,
  MEDIA_MONITORING_DATA,
  TRENDING_ISSUES_DATA,
} from '../data/mockSimulationData';
import {
  EvaluationOutcome,
  MediaArticle,
  MonitoringScenario,
  NavTab,
  SocialPost,
  TrendPoint,
} from '../types/crisis';
import {AnimatedCounter} from './AnimatedCounter';
import {SentimentTrendChart} from './SentimentTrendChart';
import {formatFullDate} from '../utils/dateFormat';

interface DashboardViewProps {
  scenario: MonitoringScenario;
  onScenarioChange: (scenario: MonitoringScenario) => void;
  posts: SocialPost[];
  sentimentStats: {
    positif: number;
    netral: number;
    negatif: number;
    totalDisplayedPosts: number;
  };
  crisisThreshold: number;
  isTrendingCrisis: boolean;
  onToggleTrendingCrisis: () => void;
  isCrisis: boolean;
  trendData: TrendPoint[];
  teamActivated: boolean;
  postsHeld: boolean;
  evaluationOutcome: EvaluationOutcome;
  onNavigate: (tab: NavTab) => void;
  onInspectKeyword: (keyword: string) => void;
  onActivateTeamAndGo: () => void;
  onSaveRoutineReport: () => void;
  routineSavedBanner: string | null;
}

const fadeUpVariants = {
  hidden: {opacity: 0, y: 18},
  visible: {
    opacity: 1,
    y: 0,
    transition: {duration: 0.4, ease: 'easeOut' as const},
  },
};

const cardInteractiveClass =
  'group transition-all duration-200 ease-out hover:-translate-y-1.5 hover:border-sky-400/90 dark:hover:border-sky-400/70 hover:bg-white/95 dark:hover:bg-slate-900/95 hover:shadow-[0_14px_36px_rgba(37,99,235,0.14)] dark:hover:shadow-[0_14px_36px_rgba(56,189,248,0.16)]';

export const DashboardView: React.FC<DashboardViewProps> = ({
  scenario,
  onScenarioChange,
  posts,
  sentimentStats,
  crisisThreshold,
  isTrendingCrisis,
  onToggleTrendingCrisis,
  isCrisis,
  trendData,
  teamActivated,
  postsHeld,
  evaluationOutcome,
  onNavigate,
  onInspectKeyword,
  onActivateTeamAndGo,
  onSaveRoutineReport,
  routineSavedBanner,
}) => {
  const [mediaToneFilter, setMediaToneFilter] = useState<
    'Semua' | 'Kritis' | 'Netral' | 'Mendukung'
  >('Semua');
  const [selectedArticle, setSelectedArticle] = useState<MediaArticle | null>(
    null
  );

  const riaRicisMentions = Math.round(sentimentStats.totalDisplayedPosts * 0.56);
  const karhutlaMentions = sentimentStats.totalDisplayedPosts - riaRicisMentions;

  const platformCounts = {
    Instagram: Math.round(sentimentStats.totalDisplayedPosts * 0.36),
    TikTok: Math.round(sentimentStats.totalDisplayedPosts * 0.31),
    X:
      sentimentStats.totalDisplayedPosts -
      Math.round(sentimentStats.totalDisplayedPosts * 0.36) -
      Math.round(sentimentStats.totalDisplayedPosts * 0.31),
  };

  const filteredMedia =
    mediaToneFilter === 'Semua'
      ? MEDIA_MONITORING_DATA
      : MEDIA_MONITORING_DATA.filter((m) => m.tone === mediaToneFilter);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="space-y-10">
      {/* 1. HIGHLIGHT UTAMA: VIGIL & RINGKASAN PEMANTAUAN */}
      <motion.section
        id="overview"
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.35}}
        className="space-y-5 scroll-mt-24"
      >
        {/* Highlight Utama Website: VIGIL */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/95 via-sky-50/80 to-indigo-50/70 dark:from-slate-900/95 dark:via-slate-900/90 dark:to-slate-800/85 backdrop-blur-xl border border-sky-200/90 dark:border-sky-500/30 p-5 sm:p-7 shadow-[0_14px_40px_rgba(37,99,235,0.1)] transition-all duration-200 hover:border-sky-300 dark:hover:border-sky-400/60 hover:shadow-[0_18px_48px_rgba(37,99,235,0.16)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-br from-sky-300/25 via-cyan-200/20 to-indigo-300/20 dark:from-sky-500/15 dark:to-indigo-500/10 blur-2xl"
          />
          <div className="relative space-y-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 via-sky-600 to-cyan-500 dark:from-sky-300 dark:via-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
                VIGIL
              </h1>
              <span className="font-display text-base sm:text-xl lg:text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                PR Crisis Monitoring Center
              </span>
            </div>

            <p className="font-display text-sm sm:text-lg font-semibold italic tracking-wide text-cyan-700 dark:text-cyan-300">
              Detect Early. Respond Strategically.
            </p>

            <div className="pt-3 border-t border-sky-200/75 dark:border-slate-700/80 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-blue-700 dark:text-sky-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{formatFullDate(new Date())}</span>
              </span>
              <span aria-hidden="true" className="text-sky-300 dark:text-slate-600">
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                Kata Kunci: “Ria Ricis”, “Karhutla”
              </span>
            </div>
          </div>
        </div>

        {/* Ringkasan Pemantauan (Terpisah dari highlight VIGIL) */}
        <div className="rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 shadow-[0_8px_28px_rgba(37,99,235,0.06)] transition-all duration-200 hover:border-sky-300 dark:hover:border-sky-500/50 hover:shadow-[0_12px_34px_rgba(37,99,235,0.1)]">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              Ringkasan Pemantauan
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Gambaran kondisi reputasi dan distribusi sentimen percakapan publik
              saat ini.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div
              className="grid grid-cols-1 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700"
              role="group"
              aria-label="Pilih skenario kondisi pemantauan"
            >
              <button
                type="button"
                onClick={() => onScenarioChange('crisis')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all text-center cursor-pointer ${
                  scenario === 'crisis'
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_4px_14px_rgba(37,99,235,0.3)]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-300 hover:bg-white/70 dark:hover:bg-slate-700/60'
                }`}
              >
                Kondisi Krisis (65% Negatif)
              </button>
              <button
                type="button"
                onClick={() => onScenarioChange('normal')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all text-center cursor-pointer ${
                  scenario === 'normal'
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_4px_14px_rgba(37,99,235,0.3)]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-300 hover:bg-white/70 dark:hover:bg-slate-700/60'
                }`}
              >
                Kondisi Terkendali (20% Negatif)
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTrendingCrisis}
              title="Ubah status Topik Tren Krisis untuk menguji deteksi peringatan"
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5 hover:-translate-y-0.5 ${
                isTrendingCrisis
                  ? 'bg-red-50/90 dark:bg-red-950/60 border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 hover:shadow-[0_8px_22px_rgba(220,38,38,0.2)]'
                  : 'bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400 hover:shadow-[0_8px_22px_rgba(37,99,235,0.12)]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tren Krisis: {isTrendingCrisis ? 'Aktif' : 'Nonaktif'}</span>
            </button>
          </div>
        </div>

        {routineSavedBanner && (
          <div
            className="rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-[0_8px_24px_rgba(16,185,129,0.08)]"
            role="status"
          >
            <div className="flex items-start gap-3">
              <FileCheck2
                className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm text-emerald-950 dark:text-emerald-100">
                <p className="font-semibold">Laporan Rutin Harian Disimpan</p>
                <p className="text-emerald-800 dark:text-emerald-300">
                  {routineSavedBanner}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('laporan')}
              className="px-4 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-xl hover:bg-emerald-800 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(4,120,87,0.28)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lihat Laporan
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('analisis')}
            className={`text-left rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_8px_24px_rgba(37,99,235,0.04)] cursor-pointer ${cardInteractiveClass}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors">
                Total Percakapan
              </span>
              <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-sky-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Activity className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold font-mono text-slate-900 dark:text-white mt-2">
              <AnimatedCounter value={sentimentStats.totalDisplayedPosts} />
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Instagram · TikTok · X
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('analisis')}
            className={`text-left rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_8px_24px_rgba(37,99,235,0.04)] cursor-pointer ${cardInteractiveClass}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                Sentimen Positif
              </span>
              <div className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white transition-all">
                <Smile className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold font-mono text-cyan-700 dark:text-cyan-400 mt-2">
              <AnimatedCounter value={sentimentStats.positif} suffix="%" />
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Dukungan & apresiasi publik
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('analisis')}
            className={`text-left rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_8px_24px_rgba(37,99,235,0.04)] cursor-pointer ${cardInteractiveClass}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                Sentimen Netral
              </span>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-500 dark:text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Meh className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-2">
              <AnimatedCounter value={sentimentStats.netral} suffix="%" />
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Informasi & pantauan umum
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(isCrisis ? 'penanganan' : 'analisis')}
            className={`text-left rounded-2xl backdrop-blur-md border p-5 shadow-[0_8px_24px_rgba(37,99,235,0.04)] cursor-pointer group transition-all duration-200 ease-out hover:-translate-y-1.5 ${
              sentimentStats.negatif > crisisThreshold
                ? 'bg-red-50/85 dark:bg-red-950/45 border-red-300 dark:border-red-800 hover:border-red-400 hover:shadow-[0_14px_36px_rgba(220,38,38,0.2)]'
                : 'bg-white/80 dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800 hover:border-sky-400 hover:shadow-[0_14px_36px_rgba(37,99,235,0.14)]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Sentimen Negatif
              </span>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all group-hover:scale-110 ${
                  sentimentStats.negatif > crisisThreshold
                    ? 'bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-300 group-hover:bg-red-600 group-hover:text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 group-hover:bg-blue-600 group-hover:text-white'
                }`}
              >
                <Frown className="w-4 h-4" />
              </div>
            </div>
            <p
              className={`text-3xl font-bold font-mono mt-2 ${
                sentimentStats.negatif > crisisThreshold
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              <AnimatedCounter value={sentimentStats.negatif} suffix="%" />
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Ambang peringatan &gt;{crisisThreshold}%
            </p>
          </button>
        </div>
      </motion.section>

      {/* 2. LIVE MONITORING (Brand Mention Tracker) */}
      <motion.section
        id="live"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once: true, amount: 0.15}}
        className="space-y-4 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Pemantauan Langsung & Pelacakan Penyebutan
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                </span>
                <span>Pemantauan Aktif</span>
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pelacakan jumlah penyebutan kata kunci utama dan arus komentar
              terbaru dari media sosial.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('analisis')}
            className="px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-sky-200/80 dark:border-slate-700 text-xs font-semibold text-blue-600 dark:text-sky-400 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(37,99,235,0.14)] transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Buka Pengumpulan Data Lengkap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            className={`lg:col-span-5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-sky-200/70 dark:border-slate-800 p-4 sm:p-5 space-y-4 shadow-[0_8px_24px_rgba(37,99,235,0.05)] ${cardInteractiveClass}`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                <Radio className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                <span>Pelacak Penyebutan & Topik</span>
              </p>
              <span className="text-[11px] font-mono text-slate-400 shrink-0">
                24 Jam Terakhir
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onInspectKeyword('Ria Ricis')}
                className="p-4 rounded-xl bg-sky-50/75 dark:bg-slate-800/70 border border-sky-200/80 dark:border-slate-700 text-left hover:border-blue-400 hover:bg-sky-100/75 dark:hover:bg-slate-800 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(37,99,235,0.16)] transition-all duration-200 cursor-pointer"
              >
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Kata Kunci “Ria Ricis”
                </p>
                <p className="text-2xl font-bold font-mono text-blue-700 dark:text-sky-400 mt-1">
                  <AnimatedCounter value={riaRicisMentions} />
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Penyebutan terdeteksi
                </p>
              </button>

              <button
                type="button"
                onClick={() => onInspectKeyword('Karhutla')}
                className="p-4 rounded-xl bg-violet-50/75 dark:bg-slate-800/70 border border-violet-200/80 dark:border-slate-700 text-left hover:border-violet-400 hover:bg-violet-100/75 dark:hover:bg-slate-800 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(139,92,246,0.16)] transition-all duration-200 cursor-pointer"
              >
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Kata Kunci “Karhutla”
                </p>
                <p className="text-2xl font-bold font-mono text-violet-700 dark:text-violet-400 mt-1">
                  <AnimatedCounter value={karhutlaMentions} />
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Penyebutan terdeteksi
                </p>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center text-xs font-mono">
              <div className="p-2 rounded-lg bg-slate-50/90 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors">
                <p className="text-slate-500 dark:text-slate-400 font-sans">
                  Instagram
                </p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                  <AnimatedCounter value={platformCounts.Instagram} />
                </p>
              </div>
              <div className="p-2 rounded-lg bg-slate-50/90 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors">
                <p className="text-slate-500 dark:text-slate-400 font-sans">
                  TikTok
                </p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                  <AnimatedCounter value={platformCounts.TikTok} />
                </p>
              </div>
              <div className="p-2 rounded-lg bg-slate-50/90 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors">
                <p className="text-slate-500 dark:text-slate-400 font-sans">X</p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                  <AnimatedCounter value={platformCounts.X} />
                </p>
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-7 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 space-y-3 shadow-[0_8px_24px_rgba(37,99,235,0.05)] ${cardInteractiveClass}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Arus Komentar & Postingan Terbaru
              </p>
              <span className="text-[11px] font-mono text-slate-400">
                Menampilkan 3 entri terkini
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {posts.slice(0, 3).map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => onInspectKeyword(post.keyword)}
                  className="w-full text-left py-3 px-2.5 rounded-xl flex items-start justify-between gap-3 hover:bg-sky-50/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm text-slate-900 dark:text-slate-100 leading-snug break-words">
                      {post.content}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-sky-400">
                        {post.platform}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.infoCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{post.timestamp}</span>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                      post.sentiment === 'Positif'
                        ? 'text-cyan-700 dark:text-cyan-400'
                        : post.sentiment === 'Negatif'
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-indigo-600 dark:text-indigo-400'
                    }`}
                  >
                    {post.sentiment}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. SENTIMENT ANALYSIS */}
      <motion.section
        id="sentiment"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once: true, amount: 0.15}}
        className="space-y-4 scroll-mt-24"
      >
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Analisis Sentimen
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Visualisasi aliran tren sentimen positif, netral, dan negatif selama 7
            hari terakhir.
          </p>
        </div>

        <div className="rounded-2xl p-[1px] bg-gradient-to-br from-sky-200/80 via-slate-200/60 to-violet-200/80 dark:from-sky-500/30 dark:via-slate-800 dark:to-violet-500/30 shadow-[0_8px_30px_rgba(37,99,235,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_42px_rgba(37,99,235,0.14)]">
          <div className="rounded-[15px] bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl p-4 sm:p-6">
            <SentimentTrendChart data={trendData} />
          </div>
        </div>
      </motion.section>

      {/* 4. ISU TREN & 5. PERINGATAN KRISIS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Trending Issues */}
        <motion.section
          id="trending"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, amount: 0.15}}
          className="lg:col-span-6 space-y-4 scroll-mt-24"
        >
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Isu yang Sedang Ramai
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Topik dan tagar yang paling cepat berkembang di percakapan publik.
            </p>
          </div>

          <div className="space-y-3">
            {TRENDING_ISSUES_DATA.map((issue) => (
              <button
                key={issue.id}
                type="button"
                onClick={() => onInspectKeyword(issue.keyword)}
                className={`w-full text-left rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-4 flex items-center justify-between gap-3 sm:gap-4 shadow-[0_4px_16px_rgba(37,99,235,0.04)] cursor-pointer ${cardInteractiveClass}`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 group-hover:scale-110 transition-transform" />
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors">
                      {issue.topic}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {issue.platforms.join(' · ')} · Sentimen Dominan:{' '}
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {issue.dominantSentiment}
                    </span>
                  </p>
                </div>

                <div className="text-right font-mono shrink-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                    {issue.mentions.toLocaleString('id-ID')}
                  </p>
                  <p className="text-xs font-semibold text-blue-600 dark:text-sky-400">
                    {issue.growthRate}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Crisis Alerts */}
        <motion.section
          id="alerts"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, amount: 0.15}}
          className="lg:col-span-6 space-y-4 scroll-mt-24"
        >
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Peringatan Krisis
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Peringatan berdasarkan tingkat urgensi dan evaluasi ambang krisis.
            </p>
          </div>

          {isCrisis ? (
            <div className="rounded-2xl bg-red-50/90 dark:bg-red-950/50 backdrop-blur-md border border-red-300 dark:border-red-800 p-4 sm:p-5 space-y-4 shadow-[0_8px_28px_rgba(220,38,38,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-red-400 hover:shadow-[0_14px_38px_rgba(220,38,38,0.2)]">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-red-700 dark:text-red-400">
                    Urgensi Tinggi · Peringatan Krisis Aktif
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {sentimentStats.negatif > crisisThreshold
                      ? `Sentimen Negatif ${sentimentStats.negatif}% (>${crisisThreshold}%)`
                      : 'Isu Menjadi Topik Tren Krisis'}
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    Segera aktifkan Tim Krisis Humas dan tahan unggahan terjadwal
                    untuk meredam eskalasi percakapan negatif.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-300 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-red-200/80 dark:border-red-800/70 text-xs">
                <span className="text-slate-700 dark:text-slate-300">
                  Tim Krisis:{' '}
                  <strong className="text-slate-900 dark:text-white">
                    {teamActivated ? 'Aktif' : 'Belum Aktif'}
                  </strong>{' '}
                  · Tahan Unggahan:{' '}
                  <strong className="text-slate-900 dark:text-white">
                    {postsHeld ? 'Aktif' : 'Belum'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={onActivateTeamAndGo}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(220,38,38,0.3)] text-white text-xs font-semibold rounded-xl transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>
                    {teamActivated
                      ? 'Lanjutkan Penanganan'
                      : 'Aktifkan Tim Krisis'}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-emerald-50/85 dark:bg-emerald-950/45 backdrop-blur-md border border-emerald-200 dark:border-emerald-800 p-5 space-y-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(16,185,129,0.16)]">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    Kondisi Terkendali
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Tidak Ditemukan Kondisi Krisis
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    Sentimen negatif berada di bawah ambang {crisisThreshold}%. Data
                    dapat diarsipkan sebagai laporan rutin harian.
                  </p>
                </div>
                <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
              </div>
              <button
                type="button"
                onClick={onSaveRoutineReport}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(37,99,235,0.28)] text-white text-xs font-semibold rounded-xl transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Simpan Data Laporan Rutin Harian</span>
              </button>
            </div>
          )}

          <div className="space-y-2.5">
            {CRISIS_ALERTS_DATA.map((alert) => (
              <button
                key={alert.id}
                type="button"
                onClick={() => onNavigate('penanganan')}
                className={`w-full text-left rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-4 flex items-start justify-between gap-3 cursor-pointer ${cardInteractiveClass}`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`font-bold ${
                        alert.urgency === 'Tinggi'
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      Urgensi {alert.urgency}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {alert.detectedAt}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {alert.source}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors">
                    {alert.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {alert.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </motion.section>
      </div>

      {/* 6. PEMANTAUAN MEDIA */}
      <motion.section
        id="media"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once: true, amount: 0.15}}
        className="space-y-4 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Pemantauan Media
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pemantauan pemberitaan media daring terkait isu Ria Ricis dan
              penanganan Karhutla.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 max-w-full">
            {(['Semua', 'Kritis', 'Netral', 'Mendukung'] as const).map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => setMediaToneFilter(tone)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  mediaToneFilter === tone
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-300 hover:bg-sky-50 dark:hover:bg-slate-800'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMedia.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              className={`text-left rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 space-y-2.5 shadow-[0_4px_20px_rgba(37,99,235,0.04)] cursor-pointer ${cardInteractiveClass}`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-blue-700 dark:text-sky-400 inline-flex items-center gap-1.5">
                  <Newspaper className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                  <span>{article.outlet}</span>
                </span>
                <span
                  className={`font-semibold ${
                    article.tone === 'Kritis'
                      ? 'text-red-600 dark:text-red-400'
                      : article.tone === 'Mendukung'
                        ? 'text-cyan-700 dark:text-cyan-400'
                        : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Nada: {article.tone}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors">
                {article.headline}
              </h3>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>
                  {article.publishedAt} · Jangkauan {article.reach}
                </span>
                <span className="font-sans font-semibold text-blue-600 dark:text-sky-400">
                  Lihat Ringkasan →
                </span>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* 7. LINIMASA KRISIS */}
      <motion.section
        id="timeline"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once: true, amount: 0.15}}
        className="space-y-4 scroll-mt-24"
      >
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Linimasa Krisis
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Kronologi perkembangan isu dan langkah respons humas berdasarkan waktu.
          </p>
        </div>

        <div className="rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-[0_8px_24px_rgba(37,99,235,0.04)]">
          <div className="space-y-2">
            {CRISIS_TIMELINE_DATA.map((ev, index) => {
              const isCompleted =
                index < 3 ||
                (index === 3 && teamActivated) ||
                (index === 4 && evaluationOutcome === 'decreased');
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() =>
                    onNavigate(index < 3 ? 'analisis' : 'penanganan')
                  }
                  className="w-full text-left flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-6 p-3.5 rounded-xl border border-transparent hover:border-sky-200/80 dark:hover:border-slate-700 hover:bg-sky-50/60 dark:hover:bg-slate-800/60 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(37,99,235,0.08)] transition-all duration-200 cursor-pointer"
                >
                  <div className="sm:w-36 shrink-0 flex items-center gap-2 text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{ev.time}</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        Fase {ev.phase}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold ${
                          isCompleted
                            ? 'text-cyan-700 dark:text-cyan-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isCompleted ? 'Tercatat' : 'Menunggu Eksekusi'}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ev.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 8. FOOTER */}
      <footer
        id="footer"
        className="rounded-2xl bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-slate-600 dark:text-slate-400 transition-all hover:border-sky-300 dark:hover:border-slate-700"
      >
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600 dark:text-sky-400" />
            <span>VIGIL — PR Crisis Monitoring Center</span>
          </p>
          <p>
            Detect Early. Respond Strategically. — Pemantauan Sentimen Publik,
            Deteksi Dini Krisis, dan Pemulihan Reputasi.
          </p>
        </div>

        <nav
          aria-label="Navigasi bagian bawah"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-medium"
        >
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
          >
            Ringkasan
          </button>
          <button
            type="button"
            onClick={() => onNavigate('analisis')}
            className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
          >
            Pengumpulan & Analisis
          </button>
          <button
            type="button"
            onClick={() => onNavigate('penanganan')}
            className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
          >
            Penanganan Krisis
          </button>
          <button
            type="button"
            onClick={() => onNavigate('laporan')}
            className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
          >
            Arsip Laporan
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pengaturan')}
            className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
          >
            Pengaturan
          </button>
        </nav>
      </footer>

      {/* Modal Detail Pemberitaan Media */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-sky-400">
                  <Newspaper className="w-3.5 h-3.5" />
                  <span>{selectedArticle.outlet}</span>
                  <span>·</span>
                  <span>Nada: {selectedArticle.tone}</span>
                </span>
                <h3
                  id="media-modal-title"
                  className="text-base font-bold text-slate-900 dark:text-white leading-snug"
                >
                  {selectedArticle.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                aria-label="Tutup pratinjau media"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-wrap gap-3">
              <span>Terbit: {selectedArticle.publishedAt}</span>
              <span>·</span>
              <span>Estimasi Jangkauan: {selectedArticle.reach}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              Pemberitaan ini memantau perkembangan opini publik terkait isu Ria
              Ricis dan situasi Karhutla. Tim Humas disarankan menyelaraskan
              pernyataan resmi agar pesan empati dan aksi bantuan nyata menjadi
              sorotan utama media.
            </p>

            <div className="pt-2 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onInspectKeyword('Karhutla');
                }}
                className="px-3.5 py-2 text-xs font-semibold bg-sky-50 dark:bg-slate-800 text-blue-700 dark:text-sky-300 border border-sky-200 dark:border-slate-700 rounded-xl hover:bg-sky-100 cursor-pointer"
              >
                Tinjau Komentar Terkait
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onNavigate(isCrisis ? 'penanganan' : 'laporan');
                }}
                className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl cursor-pointer"
              >
                {isCrisis ? 'Buka Penanganan Krisis' : 'Lihat Arsip Laporan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
