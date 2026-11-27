import React, {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  BarChart2,
  Bell,
  ClipboardList,
  FileText,
  Home,
  Megaphone,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Settings,
  User,
} from 'lucide-react';
import {AnalysisView} from './components/AnalysisView';
import {DashboardView} from './components/DashboardView';
import {HandlingView} from './components/HandlingView';
import {NotificationCenter} from './components/NotificationCenter';
import {ReportsView} from './components/ReportsView';
import {SettingsView} from './components/SettingsView';
import {ToastContainer} from './components/ToastContainer';
import {
  CRISIS_SCENARIO_POSTS,
  CRISIS_TREND_DATA,
  DEFAULT_CLARIFICATION_PLAN,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  NORMAL_SCENARIO_POSTS,
  NORMAL_TREND_DATA,
} from './data/mockSimulationData';
import {
  ClarificationPlan,
  CrisisReport,
  EvaluationOutcome,
  ExecutionState,
  HandlingSubStep,
  MonitoringScenario,
  NavTab,
  NotificationItem,
  Platform,
  SocialPost,
  ThemeMode,
  ToastMessage,
} from './types/crisis';
import {
  formatCompactDateTime,
  formatFullDate,
  formatLiveDateTime,
  formatReportIdDatePart,
} from './utils/dateFormat';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  // Monitoring Scenario & Posts
  const [scenario, setScenario] = useState<MonitoringScenario>('crisis');
  const [crisisPosts, setCrisisPosts] =
    useState<SocialPost[]>(CRISIS_SCENARIO_POSTS);
  const [normalPosts, setNormalPosts] =
    useState<SocialPost[]>(NORMAL_SCENARIO_POSTS);
  const [isTrendingCrisis, setIsTrendingCrisis] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [crisisThreshold, setCrisisThreshold] = useState<number>(60);
  const [enabledPlatforms, setEnabledPlatforms] = useState<Platform[]>([
    'Instagram',
    'TikTok',
    'X',
  ]);

  // Crisis Handling Workflow State
  const [teamActivated, setTeamActivated] = useState<boolean>(false);
  const [activatedAt, setActivatedAt] = useState<string | null>(null);
  const [postsHeld, setPostsHeld] = useState<boolean>(false);
  const [handlingSubStep, setHandlingSubStep] =
    useState<HandlingSubStep>('aktivasi');
  const [clarificationPlan, setClarificationPlan] = useState<ClarificationPlan>(
    DEFAULT_CLARIFICATION_PLAN
  );
  const [executionState, setExecutionState] = useState<ExecutionState>({
    channels: ['Instagram', 'TikTok', 'X'],
    pressReleaseIncluded: true,
    aidDispatched: true,
    executedAt: null,
  });
  const [evaluationOutcome, setEvaluationOutcome] =
    useState<EvaluationOutcome>('pending');

  // Reports State
  const [reports, setReports] = useState<CrisisReport[]>(INITIAL_REPORTS);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(
    INITIAL_REPORTS[0]?.id ?? null
  );
  const [routineSavedBanner, setRoutineSavedBanner] = useState<string | null>(
    null
  );

  // Notifications & Toasts
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [notifOpen, setNotifOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [themeMode]);

  const pushToast = (
    title: string,
    description: string,
    variant: ToastMessage['variant'] = 'info'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), {id, title, description, variant}]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const pushNotification = (
    title: string,
    message: string,
    severity: NotificationItem['severity'],
    targetTab?: NavTab
  ) => {
    const item: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      timestamp: `${formatCompactDateTime()} · Baru saja`,
      severity,
      read: false,
      targetTab,
    };
    setNotifications((prev) => [item, ...prev]);
  };

  const navigateWithTransition = (tab: NavTab) => {
    if (tab === activeTab) return;
    setIsTransitioning(true);
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
    window.setTimeout(() => setIsTransitioning(false), 260);
  };

  const activePosts = scenario === 'crisis' ? crisisPosts : normalPosts;
  const baseVolume = scenario === 'crisis' ? 1230 : 780;
  const addedCount =
    scenario === 'crisis'
      ? crisisPosts.length - CRISIS_SCENARIO_POSTS.length
      : normalPosts.length - NORMAL_SCENARIO_POSTS.length;
  const totalDisplayedPosts = baseVolume + addedCount;

  const sentimentStats = useMemo(() => {
    const total = activePosts.length || 1;
    const posCount = activePosts.filter((p) => p.sentiment === 'Positif').length;
    const neuCount = activePosts.filter((p) => p.sentiment === 'Netral').length;
    const positif = Math.round((posCount / total) * 100);
    const netral = Math.round((neuCount / total) * 100);
    const negatif = Math.max(0, 100 - positif - netral);
    return {
      positif,
      netral,
      negatif,
      totalDisplayedPosts,
    };
  }, [activePosts, totalDisplayedPosts]);

  const isCrisis = sentimentStats.negatif > crisisThreshold || isTrendingCrisis;

  const trendData = useMemo(() => {
    const base = scenario === 'crisis' ? CRISIS_TREND_DATA : NORMAL_TREND_DATA;
    return base.map((point, index) => {
      if (index === base.length - 1) {
        return {
          ...point,
          positif: sentimentStats.positif,
          netral: sentimentStats.netral,
          negatif: sentimentStats.negatif,
        };
      }
      return point;
    });
  }, [scenario, sentimentStats]);

  const handleScenarioChange = (next: MonitoringScenario) => {
    setScenario(next);
    setRoutineSavedBanner(null);
    if (next === 'normal') {
      setIsTrendingCrisis(false);
      pushToast(
        'Kondisi Terkendali Aktif',
        'Sentimen negatif berada di angka 20% (di bawah ambang krisis).',
        'success'
      );
    } else {
      setIsTrendingCrisis(true);
      pushToast(
        'Peringatan Kondisi Krisis',
        'Sentimen negatif mencapai 65% dan isu berstatus trending krisis.',
        'crisis'
      );
    }
  };

  const handleAddPost = (
    newPost: Omit<SocialPost, 'id' | 'timestamp' | 'engagement'>
  ) => {
    const created: SocialPost = {
      ...newPost,
      id: `post-custom-${Date.now()}`,
      timestamp: `${formatCompactDateTime()} · Baru saja`,
      engagement: 1,
    };
    if (scenario === 'crisis') {
      setCrisisPosts((prev) => [created, ...prev]);
    } else {
      setNormalPosts((prev) => [created, ...prev]);
    }
    pushNotification(
      `Data Baru dari ${created.platform}`,
      `${created.author} (${created.sentiment}): "${created.content.slice(0, 60)}..."`,
      created.sentiment === 'Negatif' ? 'warning' : 'info',
      'analisis'
    );
    pushToast(
      'Data Komentar Ditambahkan',
      `Entri baru dari ${created.platform} berhasil masuk ke daftar pemantauan.`,
      'info'
    );
  };

  const handleActivateTeamAndGo = () => {
    if (!teamActivated) {
      setTeamActivated(true);
      setActivatedAt(formatLiveDateTime());
      setPostsHeld(true);
      pushNotification(
        'Tim Krisis Humas Diaktifkan',
        'Penahanan unggahan terjadwal telah dijalankan.',
        'urgent',
        'penanganan'
      );
      pushToast(
        'Tim Krisis Humas Diaktifkan',
        'Penahanan postingan aktif. Siapkan pernyataan klarifikasi resmi.',
        'crisis'
      );
    }
    setHandlingSubStep('aktivasi');
    navigateWithTransition('penanganan');
  };

  const handleActivateTeam = () => {
    setTeamActivated(true);
    setActivatedAt(formatLiveDateTime());
    setPostsHeld(true);
    pushNotification(
      'Tim Krisis Humas Diaktifkan',
      'Seluruh jadwal konten komersial ditahan sementara.',
      'urgent',
      'penanganan'
    );
    pushToast(
      'Tim Krisis & Tahan Post Aktif',
      'Tim Krisis Humas siap menyusun klarifikasi dan aksi bantuan.',
      'info'
    );
  };

  const handleExecutePublication = (
    channels: Platform[],
    pressRelease: boolean
  ) => {
    setExecutionState({
      channels,
      pressReleaseIncluded: pressRelease,
      aidDispatched: true,
      executedAt: formatLiveDateTime(),
    });
    setEvaluationOutcome('pending');
    pushNotification(
      'Klarifikasi & Aksi Bantuan Dieksekusi',
      `Publikasi dikirim ke ${channels.join(', ')}${pressRelease ? ' & Siaran Pers' : ''}.`,
      'info',
      'penanganan'
    );
    pushToast(
      'Publikasi & Aksi Bantuan Terkirim',
      'Lanjutkan ke tahap Cek Efektivitas untuk mengevaluasi penurunan sentimen.',
      'success'
    );
  };

  const handleReevaluateStrategy = (note: string) => {
    setClarificationPlan((prev) => ({
      ...prev,
      revisionCount: prev.revisionCount + 1,
      revisionNote: note.trim(),
    }));
    setEvaluationOutcome('pending');
    setHandlingSubStep('formula');
    pushNotification(
      'Revaluasi Strategi Komunikasi',
      'Formula klarifikasi dan aksi bantuan dibuka kembali untuk revisi.',
      'warning',
      'penanganan'
    );
    pushToast(
      'Revaluasi Strategi',
      'Silakan perbarui klarifikasi dan tabel aksi empati bencana.',
      'crisis'
    );
  };

  const handleSaveRoutineReport = () => {
    const newId = `RPT-${formatReportIdDatePart()}-${String(reports.length + 1).padStart(2, '0')}`;
    const newReport: CrisisReport = {
      id: newId,
      type: 'routine',
      title: `Laporan Pemantauan Rutin Harian — ${formatFullDate(new Date())}`,
      createdAt: formatCompactDateTime(),
      scenarioLabel: 'Pemantauan Harian',
      totalPosts: totalDisplayedPosts,
      sentimentBefore: {
        positif: sentimentStats.positif,
        netral: sentimentStats.netral,
        negatif: sentimentStats.negatif,
      },
      trendingCrisis: isTrendingCrisis,
      teamActivated: false,
      postsHeld: false,
      summary: `Pemantauan kata kunci "Ria Ricis" dan "Karhutla" mencatat sentimen negatif ${sentimentStats.negatif}% (di bawah ambang batas krisis ${crisisThreshold}%) dan tidak berstatus topik tren krisis. Data disimpan sebagai laporan rutin harian.`,
    };
    setReports((prev) => [newReport, ...prev]);
    setSelectedReportId(newId);
    setRoutineSavedBanner(
      `Laporan ${newId} telah ditambahkan ke arsip Laporan Monitoring Rutin Harian.`
    );
    pushNotification(
      'Laporan Rutin Harian Tersimpan',
      `Arsip ${newId} berhasil dibuat.`,
      'info',
      'laporan'
    );
    pushToast(
      'Laporan Rutin Tersimpan',
      `Laporan ${newId} berhasil ditambahkan ke arsip.`,
      'success'
    );
  };

  const handleCreateRecoveryReport = () => {
    const newId = `PR-${formatReportIdDatePart()}-${String(reports.length + 1).padStart(2, '0')}`;
    const channelsText = [
      ...executionState.channels,
      ...(executionState.pressReleaseIncluded ? ['Siaran Pers'] : []),
    ];
    const completedAidSummary = clarificationPlan.empathyActions
      .map((a) => `${a.actionName} (${a.status})`)
      .join('; ');

    const recoveryReport: CrisisReport = {
      id: newId,
      type: 'recovery',
      title: 'Laporan Pemulihan Citra — Isu Ria Ricis & Karhutla',
      createdAt: formatCompactDateTime(),
      scenarioLabel: 'Penanganan Krisis',
      totalPosts: totalDisplayedPosts,
      sentimentBefore: {
        positif: sentimentStats.positif,
        netral: sentimentStats.netral,
        negatif: sentimentStats.negatif,
      },
      sentimentAfter: {
        positif: 48,
        netral: 24,
        negatif: 28,
      },
      trendingCrisis: isTrendingCrisis,
      teamActivated,
      postsHeld,
      clarificationHeadline: clarificationPlan.headline,
      empathyAction: completedAidSummary,
      channelsUsed: channelsText,
      revisionRounds: clarificationPlan.revisionCount,
      summary: `Krisis sentimen negatif (${sentimentStats.negatif}%) berhasil ditangani melalui aktivasi Tim Krisis Humas, penahanan unggahan terjadwal, publikasi klarifikasi empatik di ${channelsText.join(', ')}, serta pelaksanaan aksi bantuan karhutla terukur. Evaluasi pascatindakan menunjukkan sentimen negatif turun menjadi 28% dan sentimen positif meningkat menjadi 48%.`,
    };

    setReports((prev) => [recoveryReport, ...prev]);
    setSelectedReportId(newId);
    pushNotification(
      'Laporan Pemulihan Citra Dibuat',
      `${newId} siap diunduh di halaman Laporan.`,
      'info',
      'laporan'
    );
    pushToast(
      'Laporan Pemulihan Citra Dibuat',
      `Laporan Pemulihan Citra ${newId} telah ditambahkan ke arsip.`,
      'success'
    );
    navigateWithTransition('laporan');
  };

  const handleResetAll = () => {
    setScenario('crisis');
    setCrisisPosts(CRISIS_SCENARIO_POSTS);
    setNormalPosts(NORMAL_SCENARIO_POSTS);
    setIsTrendingCrisis(true);
    setSearchQuery('');
    setTeamActivated(false);
    setActivatedAt(null);
    setPostsHeld(false);
    setHandlingSubStep('aktivasi');
    setClarificationPlan(DEFAULT_CLARIFICATION_PLAN);
    setExecutionState({
      channels: ['Instagram', 'TikTok', 'X'],
      pressReleaseIncluded: true,
      aidDispatched: true,
      executedAt: null,
    });
    setEvaluationOutcome('pending');
    setRoutineSavedBanner(null);
    setCrisisThreshold(60);
    setEnabledPlatforms(['Instagram', 'TikTok', 'X']);
    setNotifications(INITIAL_NOTIFICATIONS);
    pushToast(
      'Data & Pengaturan Direset',
      'Kondisi pemantauan dikembalikan ke kondisi awal.',
      'info'
    );
    navigateWithTransition('dashboard');
  };

  const handleToggleEnabledPlatform = (platform: Platform) => {
    setEnabledPlatforms((prev) => {
      if (prev.includes(platform)) {
        if (prev.length === 1) return prev;
        return prev.filter((p) => p !== platform);
      }
      return [...prev, platform];
    });
  };

  const handleInspectKeyword = (kw: string) => {
    setSearchQuery(kw);
    navigateWithTransition('analisis');
  };

  const handleTopSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateWithTransition('analisis');
  };

  const scrollToDashboardSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeTab !== 'dashboard') {
      setActiveTab('dashboard');
      window.setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({behavior: 'smooth', block: 'start'});
      }, 300);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const mainNavItems: Array<{
    id: NavTab;
    label: string;
    icon: React.ComponentType<{className?: string}>;
  }> = [
    {id: 'dashboard', label: 'Dashboard', icon: Home},
    {id: 'analisis', label: 'Analisis', icon: BarChart2},
    {id: 'penanganan', label: 'Penanganan', icon: ClipboardList},
    {id: 'laporan', label: 'Laporan', icon: FileText},
  ];

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#F7FAFF] via-[#EEF5FF] to-[#F3EEFF] dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Mobile Sidebar Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Expandable Left Sidebar (Glassmorphic Icy-Blue/White) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 lg:sticky lg:top-0 lg:h-screen bg-white/80 dark:bg-slate-900/85 backdrop-blur-xl border-r border-sky-200/70 dark:border-slate-800 flex flex-col justify-between transition-all duration-200 shrink-0 ${
          sidebarExpanded ? 'w-64' : 'w-[76px]'
        } ${
          mobileMenuOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="px-4 py-5 border-b border-sky-100 dark:border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(37,99,235,0.25)]">
                <Megaphone className="w-5 h-5" aria-hidden="true" />
              </div>
              {sidebarExpanded && (
                <div className="min-w-0">
                  <p className="font-display text-sm font-extrabold tracking-wide leading-tight text-slate-900 dark:text-white whitespace-nowrap">
                    VIGIL
                  </p>
                  <p className="font-display text-[11px] font-medium leading-tight text-blue-600 dark:text-sky-400 whitespace-nowrap">
                    PR Crisis Monitoring Center
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSidebarExpanded((prev) => !prev)}
              title={sidebarExpanded ? 'Ciutkan sidebar' : 'Perluas sidebar'}
              aria-label={
                sidebarExpanded ? 'Ciutkan sidebar' : 'Perluas sidebar'
              }
              className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            >
              {sidebarExpanded ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <PanelLeftOpen className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Mobile Quick Search inside Drawer */}
          <div className="px-3 pt-3 lg:hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                navigateWithTransition('analisis');
              }}
              className="relative"
            >
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Telusuri kata kunci..."
                aria-label="Telusuri kata kunci"
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-100/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </form>
          </div>

          {/* Primary Navigation (Dashboard, Analisis, Penanganan, Laporan, Pengaturan) */}
          <nav className="p-3 space-y-1.5" aria-label="Menu utama">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  onClick={() => navigateWithTransition(item.id)}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white font-semibold shadow-[0_8px_22px_rgba(37,99,235,0.28)]'
                      : 'text-slate-700 dark:text-slate-300 hover:-translate-y-0.5 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-sky-300 hover:shadow-[0_6px_18px_rgba(37,99,235,0.1)]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {sidebarExpanded && <span>{item.label}</span>}
                  </span>
                  {sidebarExpanded && item.id === 'penanganan' && isCrisis && (
                    <span
                      className={`text-[11px] font-semibold ${
                        active
                          ? 'text-white'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      Krisis
                    </span>
                  )}
                  {sidebarExpanded && item.id === 'laporan' && (
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        active
                          ? 'text-sky-100'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {reports.length}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-sky-100 dark:border-slate-800">
              <button
                type="button"
                title="Pengaturan"
                onClick={() => navigateWithTransition('pengaturan')}
                className={`w-full px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  activeTab === 'pengaturan'
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white font-semibold shadow-[0_8px_22px_rgba(37,99,235,0.28)]'
                    : 'text-slate-700 dark:text-slate-300 hover:-translate-y-0.5 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-sky-300 hover:shadow-[0_6px_18px_rgba(37,99,235,0.1)]'
                }`}
              >
                <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
                {sidebarExpanded && <span>Pengaturan</span>}
              </button>
            </div>
          </nav>
        </div>

        {/* Bottom Reset Action */}
        <div className="p-3 border-t border-sky-100 dark:border-slate-800">
          <button
            type="button"
            title="Muat ulang data pemantauan ke kondisi awal"
            onClick={handleResetAll}
            className="w-full py-2.5 px-3 rounded-xl bg-sky-50/80 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 text-blue-700 dark:text-sky-300 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {sidebarExpanded && <span>Atur Ulang Data</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Transition Progress Line */}
        {isTransitioning && (
          <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-gradient-to-r from-sky-400 via-blue-600 to-violet-500 animate-pulse" />
        )}

        {/* Sticky Floating Rounded-Pill Navbar */}
        <div className="sticky top-2 sm:top-3 z-30 px-3 sm:px-6 pt-2 sm:pt-3">
          <header className="max-w-[1280px] mx-auto rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-sky-200/80 dark:border-slate-700/80 shadow-[0_8px_30px_rgba(37,99,235,0.08)] px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
            {/* Zone 1: Animated Hamburger + Brand */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center gap-1.5 text-slate-700 dark:text-slate-200 hover:border-blue-400 cursor-pointer shrink-0"
                aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={mobileMenuOpen}
              >
                <span
                  className={`w-4 h-0.5 bg-current rounded-full transition-transform duration-200 ${
                    mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                />
                <span
                  className={`w-4 h-0.5 bg-current rounded-full transition-opacity duration-200 ${
                    mobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`w-4 h-0.5 bg-current rounded-full transition-transform duration-200 ${
                    mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => navigateWithTransition('dashboard')}
                className="font-display text-xs sm:text-base font-bold tracking-tight text-slate-900 dark:text-white truncate cursor-pointer text-left flex items-center gap-1.5"
              >
                <span className="font-extrabold tracking-wide">VIGIL</span>
                <span className="hidden sm:inline font-medium text-xs text-blue-600 dark:text-sky-400">
                  · PR Crisis Monitoring Center
                </span>
              </button>
            </div>

            {/* Zone 2: Smooth-Scroll Section Nav Links */}
            <nav
              aria-label="Navigasi bagian halaman utama"
              className="hidden xl:flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              {[
                {id: 'overview', label: 'Ringkasan'},
                {id: 'live', label: 'Pantau Langsung'},
                {id: 'sentiment', label: 'Sentimen'},
                {id: 'trending', label: 'Isu Tren'},
                {id: 'alerts', label: 'Peringatan'},
                {id: 'media', label: 'Media'},
                {id: 'timeline', label: 'Linimasa'},
              ].map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToDashboardSection(sec.id)}
                  className="px-2.5 py-1 rounded-full hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sec.label}
                </button>
              ))}
            </nav>

            {/* Zone 3: Search + Notification Icon + Account Icon */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <form
                onSubmit={handleTopSearchSubmit}
                className="relative hidden md:block w-44 lg:w-56"
              >
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Telusuri kata kunci..."
                  aria-label="Telusuri kata kunci"
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-100/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </form>

              {/* Notification Icon directly left of Account Icon */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  title="Pusat Notifikasi"
                  aria-label="Buka pusat notifikasi"
                  className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-sky-50/90 dark:bg-slate-800 border border-sky-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-400 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(37,99,235,0.2)] flex items-center justify-center transition-all cursor-pointer"
                >
                  <Bell className="w-4 h-4" aria-hidden="true" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                <NotificationCenter
                  open={notifOpen}
                  onClose={() => setNotifOpen(false)}
                  notifications={notifications}
                  onMarkAllRead={() =>
                    setNotifications((prev) =>
                      prev.map((n) => ({...n, read: true}))
                    )
                  }
                  onMarkRead={(id) =>
                    setNotifications((prev) =>
                      prev.map((n) => (n.id === id ? {...n, read: true} : n))
                    )
                  }
                  onClearAll={() => setNotifications([])}
                  onSelectNotification={(notif) => {
                    if (notif.targetTab) {
                      navigateWithTransition(notif.targetTab);
                    }
                  }}
                />
              </div>

              {/* Account Icon */}
              <button
                type="button"
                onClick={() => navigateWithTransition('pengaturan')}
                title="Pengaturan Akun & Tampilan"
                aria-label="Pengaturan Akun & Tampilan"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(37,99,235,0.38)] transition-all cursor-pointer"
              >
                <User className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>
        </div>

        {/* Active View Viewport */}
        <main className="flex-1 px-3 sm:px-6 py-4 sm:py-6 max-w-[1280px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2, ease: 'easeOut'}}
            >
              {activeTab === 'dashboard' && (
                <DashboardView
                  scenario={scenario}
                  onScenarioChange={handleScenarioChange}
                  posts={activePosts}
                  sentimentStats={sentimentStats}
                  crisisThreshold={crisisThreshold}
                  isTrendingCrisis={isTrendingCrisis}
                  onToggleTrendingCrisis={() =>
                    setIsTrendingCrisis((prev) => !prev)
                  }
                  isCrisis={isCrisis}
                  trendData={trendData}
                  teamActivated={teamActivated}
                  postsHeld={postsHeld}
                  evaluationOutcome={evaluationOutcome}
                  onNavigate={navigateWithTransition}
                  onInspectKeyword={handleInspectKeyword}
                  onActivateTeamAndGo={handleActivateTeamAndGo}
                  onSaveRoutineReport={handleSaveRoutineReport}
                  routineSavedBanner={routineSavedBanner}
                />
              )}

              {activeTab === 'analisis' && (
                <AnalysisView
                  posts={activePosts}
                  totalVolume={totalDisplayedPosts}
                  searchQuery={searchQuery}
                  onSearchQueryChange={setSearchQuery}
                  sentimentStats={sentimentStats}
                  crisisThreshold={crisisThreshold}
                  enabledPlatforms={enabledPlatforms}
                  isTrendingCrisis={isTrendingCrisis}
                  isCrisis={isCrisis}
                  trendData={trendData}
                  onAddPost={handleAddPost}
                  onActivateTeamAndGo={handleActivateTeamAndGo}
                  onSaveRoutineReport={handleSaveRoutineReport}
                  teamActivated={teamActivated}
                />
              )}

              {activeTab === 'penanganan' && (
                <HandlingView
                  isCrisis={isCrisis}
                  sentimentStats={sentimentStats}
                  teamActivated={teamActivated}
                  activatedAt={activatedAt}
                  postsHeld={postsHeld}
                  onActivateTeam={handleActivateTeam}
                  onToggleHoldPosts={() => setPostsHeld((prev) => !prev)}
                  subStep={handlingSubStep}
                  onSubStepChange={setHandlingSubStep}
                  clarificationPlan={clarificationPlan}
                  onUpdateClarificationPlan={setClarificationPlan}
                  executionState={executionState}
                  onExecutePublication={handleExecutePublication}
                  evaluationOutcome={evaluationOutcome}
                  onSetEvaluationOutcome={setEvaluationOutcome}
                  onReevaluateStrategy={handleReevaluateStrategy}
                  onCreateRecoveryReport={handleCreateRecoveryReport}
                  onSwitchToCrisisScenario={() => handleScenarioChange('crisis')}
                  onSaveRoutineReport={handleSaveRoutineReport}
                />
              )}

              {activeTab === 'laporan' && (
                <ReportsView
                  reports={reports}
                  selectedReportId={selectedReportId}
                  onSelectReport={setSelectedReportId}
                />
              )}

              {activeTab === 'pengaturan' && (
                <SettingsView
                  themeMode={themeMode}
                  onThemeModeChange={setThemeMode}
                  crisisThreshold={crisisThreshold}
                  onCrisisThresholdChange={setCrisisThreshold}
                  enabledPlatforms={enabledPlatforms}
                  onTogglePlatform={handleToggleEnabledPlatform}
                  scenario={scenario}
                  onScenarioChange={handleScenarioChange}
                  onResetAll={handleResetAll}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Toast Notification Layer */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }
      />
    </div>
  );
}
