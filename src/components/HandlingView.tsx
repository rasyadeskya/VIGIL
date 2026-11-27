import React, {useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  FileCheck2,
  FileText,
  FolderOpen,
  Megaphone,
  MessageSquareHeart,
  PauseCircle,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  Square,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {PR_TEAM_BRIEFING} from '../data/mockSimulationData';
import {formatLiveDateTime} from '../utils/dateFormat';
import {
  ClarificationPlan,
  EmpathyActionRow,
  EmpathyActionStatus,
  EvaluationOutcome,
  ExecutionState,
  HandlingSubStep,
  Platform,
} from '../types/crisis';

interface HandlingViewProps {
  isCrisis: boolean;
  sentimentStats: {
    positif: number;
    netral: number;
    negatif: number;
  };
  teamActivated: boolean;
  activatedAt: string | null;
  postsHeld: boolean;
  onActivateTeam: () => void;
  onToggleHoldPosts: () => void;
  subStep: HandlingSubStep;
  onSubStepChange: (step: HandlingSubStep) => void;
  clarificationPlan: ClarificationPlan;
  onUpdateClarificationPlan: (plan: ClarificationPlan) => void;
  executionState: ExecutionState;
  onExecutePublication: (channels: Platform[], pressRelease: boolean) => void;
  evaluationOutcome: EvaluationOutcome;
  onSetEvaluationOutcome: (outcome: EvaluationOutcome) => void;
  onReevaluateStrategy: (note: string) => void;
  onCreateRecoveryReport: () => void;
  onSwitchToCrisisScenario: () => void;
  onSaveRoutineReport: () => void;
}

export const HandlingView: React.FC<HandlingViewProps> = ({
  isCrisis,
  sentimentStats,
  teamActivated,
  activatedAt,
  postsHeld,
  onActivateTeam,
  onToggleHoldPosts,
  subStep,
  onSubStepChange,
  clarificationPlan,
  onUpdateClarificationPlan,
  executionState,
  onExecutePublication,
  evaluationOutcome,
  onSetEvaluationOutcome,
  onReevaluateStrategy,
  onCreateRecoveryReport,
  onSwitchToCrisisScenario,
  onSaveRoutineReport,
}) => {
  const [showBriefingModal, setShowBriefingModal] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<Platform[]>(
    executionState.channels.length > 0
      ? executionState.channels
      : ['Instagram', 'TikTok', 'X']
  );
  const [includePressRelease, setIncludePressRelease] = useState(
    executionState.pressReleaseIncluded
  );
  const [aidConfirmed, setAidConfirmed] = useState(executionState.aidDispatched);
  const [revaluationInput, setRevaluationInput] = useState(
    'Pertegas permohonan maaf secara langsung dan sertakan bukti penyaluran bantuan karhutla agar publik melihat tindakan nyata.'
  );

  // Add new empathy action row state
  const [newActionName, setNewActionName] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [newPic, setNewPic] = useState('Tim Logistik & Relawan');

  const [manualChecks, setManualChecks] = useState({
    prepareClarification: false,
    publishSocial: false,
    monitorPublic: false,
  });

  const isClarificationDone =
    manualChecks.prepareClarification ||
    subStep === 'eksekusi' ||
    subStep === 'evaluasi' ||
    Boolean(executionState.executedAt);

  const isPublishDone =
    manualChecks.publishSocial || Boolean(executionState.executedAt);

  const isMonitorDone =
    manualChecks.monitorPublic || evaluationOutcome !== 'pending';

  const toggleChannel = (platform: Platform) => {
    setSelectedChannels((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handleToggleActionRow = (id: string) => {
    const updated = clarificationPlan.empathyActions.map((row) => {
      if (row.id !== id) return row;
      const nextCompleted = !row.completed;
      return {
        ...row,
        completed: nextCompleted,
        status: nextCompleted
          ? ('Terealisasi' as EmpathyActionStatus)
          : ('Terjadwal' as EmpathyActionStatus),
      };
    });
    onUpdateClarificationPlan({...clarificationPlan, empathyActions: updated});
  };

  const handleChangeActionStatus = (
    id: string,
    status: EmpathyActionStatus
  ) => {
    const updated = clarificationPlan.empathyActions.map((row) =>
      row.id === id
        ? {...row, status, completed: status === 'Terealisasi'}
        : row
    );
    onUpdateClarificationPlan({...clarificationPlan, empathyActions: updated});
  };

  const handleRemoveActionRow = (id: string) => {
    const updated = clarificationPlan.empathyActions.filter((r) => r.id !== id);
    onUpdateClarificationPlan({...clarificationPlan, empathyActions: updated});
  };

  const handleAddActionRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActionName.trim() || !newTarget.trim()) return;
    const newRow: EmpathyActionRow = {
      id: `act-${Date.now()}`,
      completed: false,
      actionName: newActionName.trim(),
      measurableTarget: newTarget.trim(),
      pic: newPic.trim() || 'Tim Humas',
      status: 'Terjadwal',
    };
    onUpdateClarificationPlan({
      ...clarificationPlan,
      empathyActions: [...clarificationPlan.empathyActions, newRow],
    });
    setNewActionName('');
    setNewTarget('');
  };

  if (!isCrisis) {
    return (
      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-8 text-center max-w-2xl mx-auto space-y-4 shadow-[0_8px_30px_rgba(37,99,235,0.06)]">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Tidak Ada Krisis yang Perlu Ditangani
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Sentimen negatif berada di angka{' '}
          <span className="font-semibold font-mono tabular-nums">
            {sentimentStats.negatif}%
          </span>{' '}
          (&le; 60%) dan tidak berstatus trending topic krisis. Data cukup
          disimpan sebagai laporan rutin harian.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onSaveRoutineReport}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            <span>Simpan Data Laporan Rutin Harian</span>
          </button>
          <button
            type="button"
            onClick={onSwitchToCrisisScenario}
            className="px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            Aktifkan Kondisi Krisis
          </button>
        </div>
      </div>
    );
  }

  const stepActiveIndex =
    subStep === 'aktivasi'
      ? 2
      : subStep === 'formula' || subStep === 'eksekusi'
        ? 3
        : 4;

  const topSteps = [
    {
      label: 'Pengumpulan Data',
      icon: FolderOpen,
      status: 'done' as const,
      onClick: undefined,
    },
    {
      label: 'Analisis Sentimen',
      icon: BarChart3,
      status: 'done' as const,
      onClick: undefined,
    },
    {
      label: 'Aktifkan Tim Krisis',
      icon: Users,
      status:
        stepActiveIndex === 2 ? ('active' as const) : ('done' as const),
      onClick: () => onSubStepChange('aktivasi'),
    },
    {
      label: 'Tindak Lanjut',
      icon: Megaphone,
      status:
        stepActiveIndex === 3
          ? ('active' as const)
          : stepActiveIndex > 3
            ? ('done' as const)
            : ('upcoming' as const),
      onClick: () => {
        if (!teamActivated) onActivateTeam();
        onSubStepChange('formula');
      },
    },
    {
      label: 'Cek Efektivitas',
      icon: ClipboardCheck,
      status:
        stepActiveIndex === 4 ? ('active' as const) : ('upcoming' as const),
      onClick: () => {
        if (executionState.executedAt) onSubStepChange('evaluasi');
      },
    },
  ];

  const completedAidCount = clarificationPlan.empathyActions.filter(
    (r) => r.completed
  ).length;

  return (
    <div className="space-y-6">
      {/* 5-Step Process Stepper */}
      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {topSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.status === 'active';
            const isDone = step.status === 'done';
            return (
              <div
                key={step.label}
                className="relative flex flex-col items-center last:col-span-2 sm:last:col-span-1"
              >
                <button
                  type="button"
                  disabled={!step.onClick}
                  onClick={step.onClick}
                  className={`flex flex-col items-center text-center group ${
                    step.onClick ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                      isActive
                        ? 'bg-gradient-to-br from-blue-600 to-sky-500 border-blue-600 text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]'
                        : isDone
                          ? 'bg-sky-50 dark:bg-slate-800 border-blue-500 text-blue-600 dark:text-sky-400'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`mt-2 text-xs leading-tight ${
                      isActive
                        ? 'font-bold text-blue-700 dark:text-sky-400'
                        : isDone
                          ? 'font-semibold text-slate-800 dark:text-slate-200'
                          : 'font-medium text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
                {index < topSteps.length - 1 && (
                  <ArrowRight
                    className="hidden sm:block w-4 h-4 text-sky-300 dark:text-slate-700 absolute -right-3.5 top-4"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Sub-navigation tabs */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:w-auto grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-1 p-1 bg-slate-100/90 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => onSubStepChange('aktivasi')}
              className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors text-left sm:text-center cursor-pointer ${
                subStep === 'aktivasi'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              1. Aktivasi Tim & Tahan Unggahan
            </button>
            <button
              type="button"
              onClick={() => {
                if (!teamActivated) onActivateTeam();
                onSubStepChange('formula');
              }}
              className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors text-left sm:text-center cursor-pointer ${
                subStep === 'formula'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              2. Formula Klarifikasi & Empati
            </button>
            <button
              type="button"
              onClick={() => {
                if (!teamActivated) onActivateTeam();
                onSubStepChange('eksekusi');
              }}
              className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors text-left sm:text-center cursor-pointer ${
                subStep === 'eksekusi'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              3. Eksekusi Publikasi & Bantuan
            </button>
            <button
              type="button"
              onClick={() => {
                if (executionState.executedAt) onSubStepChange('evaluasi');
              }}
              disabled={!executionState.executedAt}
              className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg transition-colors text-left sm:text-center ${
                !executionState.executedAt
                  ? 'text-slate-400 cursor-not-allowed'
                  : subStep === 'evaluasi'
                    ? 'bg-blue-600 text-white cursor-pointer'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer'
              }`}
            >
              4. Cek Efektivitas & Evaluasi
            </button>
          </div>

          {clarificationPlan.revisionCount > 0 && (
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              Revaluasi Strategi: Revisi ke-{clarificationPlan.revisionCount}
            </span>
          )}
        </div>
      </div>

      {/* SUB-STEP 1: Aktivasi Tim Krisis Humas & Tahan Post */}
      {subStep === 'aktivasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-6 flex flex-col justify-between space-y-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Detail Status
                </h2>
                <span
                  className={`text-xs font-semibold ${
                    teamActivated
                      ? 'text-cyan-700 dark:text-cyan-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {teamActivated ? 'Tim Krisis Aktif' : 'Menunggu Aktivasi'}
                </span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200/80 dark:border-slate-700">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                    teamActivated
                      ? 'bg-blue-600 text-white'
                      : 'bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400'
                  }`}
                >
                  <Users className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    {teamActivated
                      ? 'Tim Krisis Humas Telah Diaktifkan!'
                      : 'Tim Krisis Humas Belum Diaktifkan'}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    {teamActivated
                      ? activatedAt ?? formatLiveDateTime()
                      : 'Sentimen negatif >60% atau trending krisis terdeteksi'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-start gap-3">
                  <PauseCircle
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      postsHeld
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Penahanan Unggahan Terjadwal
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Hentikan sementara konten komersial/hiburan terjadwal selama
                      masa penanganan krisis.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleHoldPosts}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    postsHeld
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {postsHeld ? 'Unggahan Ditahan' : 'Tahan Unggahan'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {!teamActivated && (
                <button
                  type="button"
                  onClick={onActivateTeam}
                  className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>Aktifkan Tim & Tahan Unggahan</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowBriefingModal(true)}
                className="px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-800 dark:text-slate-100 text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Lihat Pengarahan Tim</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-6 flex flex-col justify-between space-y-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Aksi Berikutnya
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Daftar langkah tindak lanjut penanganan krisis humas:
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    setManualChecks((c) => ({
                      ...c,
                      prepareClarification: !c.prepareClarification,
                    }))
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-sky-50/60 dark:hover:bg-slate-800/60 flex items-center gap-3 text-left transition-colors cursor-pointer"
                >
                  {isClarificationDone ? (
                    <CheckSquare className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Siapkan klarifikasi resmi & tabel aksi empati bencana
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Susun pembukaan, isi, penutup klarifikasi dan target bantuan
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setManualChecks((c) => ({
                      ...c,
                      publishSocial: !c.publishSocial,
                    }))
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-sky-50/60 dark:hover:bg-slate-800/60 flex items-center gap-3 text-left transition-colors cursor-pointer"
                >
                  {isPublishDone ? (
                    <CheckSquare className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Publikasikan di media sosial & jalankan bantuan karhutla
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Sebarkan klarifikasi melalui Instagram, TikTok, dan X
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setManualChecks((c) => ({
                      ...c,
                      monitorPublic: !c.monitorPublic,
                    }))
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-sky-50/60 dark:hover:bg-slate-800/60 flex items-center gap-3 text-left transition-colors cursor-pointer"
                >
                  {isMonitorDone ? (
                    <CheckSquare className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Pantau respons publik & evaluasi penurunan sentimen
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Cek efektivitas tindakan terhadap sentimen negatif
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!teamActivated) onActivateTeam();
                onSubStepChange('formula');
              }}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white text-sm font-semibold rounded-xl transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Mulai Tindak Lanjut</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* SUB-STEP 2: Formula Klarifikasi (Pembukaan, Isi, Penutup) & Tabel Aksi Empati Bencana */}
      {subStep === 'formula' && (
        <div className="space-y-6">
          {/* Clarification Statement Card */}
          <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-6 space-y-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                  <span>Formula Pernyataan Klarifikasi Resmi</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Susun naskah klarifikasi secara utuh meliputi Pembukaan, Isi
                  Klarifikasi, dan Penutup.
                </p>
              </div>
              {clarificationPlan.revisionNote && (
                <div className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 max-w-md">
                  <span className="font-semibold">Catatan Revaluasi: </span>
                  {clarificationPlan.revisionNote}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Judul Surat / Pernyataan Klarifikasi
                </label>
                <input
                  type="text"
                  value={clarificationPlan.headline}
                  onChange={(e) =>
                    onUpdateClarificationPlan({
                      ...clarificationPlan,
                      headline: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-blue-700 dark:text-sky-400 mb-1">
                    1. Pembukaan Klarifikasi
                  </label>
                  <textarea
                    rows={5}
                    value={clarificationPlan.opening}
                    onChange={(e) =>
                      onUpdateClarificationPlan({
                        ...clarificationPlan,
                        opening: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-blue-700 dark:text-sky-400 mb-1">
                    2. Isi Klarifikasi & Pertanggungjawaban
                  </label>
                  <textarea
                    rows={5}
                    value={clarificationPlan.body}
                    onChange={(e) =>
                      onUpdateClarificationPlan({
                        ...clarificationPlan,
                        body: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-blue-700 dark:text-sky-400 mb-1">
                    3. Penutup & Komitmen Resmi
                  </label>
                  <textarea
                    rows={5}
                    value={clarificationPlan.closing}
                    onChange={(e) =>
                      onUpdateClarificationPlan({
                        ...clarificationPlan,
                        closing: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Structured Measurable Karhutla Empathy Action Table */}
          <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-6 space-y-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquareHeart className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                  <span>Tabel Rancangan Aksi Empati Bencana Karhutla</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Rencana tindakan terukur beserta penanggung jawab (PIC) dan
                  status pelaksanaannya.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400 tabular-nums">
                Terealisasi: {completedAidCount}/
                {clarificationPlan.empathyActions.length} program
              </span>
            </div>

            {/* Mobile Empathy Action Cards (< md) */}
            <div className="md:hidden space-y-2.5">
              {clarificationPlan.empathyActions.map((row) => (
                <div
                  key={row.id}
                  className="p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 space-y-2.5 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleActionRow(row.id)}
                      className="flex items-start gap-2.5 text-left cursor-pointer"
                      aria-label={`Tandai selesai: ${row.actionName}`}
                    >
                      {row.completed ? (
                        <CheckSquare className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span className="font-semibold text-slate-900 dark:text-white leading-snug">
                        {row.actionName}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveActionRow(row.id)}
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                      aria-label={`Hapus ${row.actionName}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-mono text-slate-600 dark:text-slate-300">
                    Target: {row.measurableTarget}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-slate-600 dark:text-slate-300">
                      PIC: {row.pic}
                    </span>
                    <select
                      aria-label={`Status untuk ${row.actionName}`}
                      value={row.status}
                      onChange={(e) =>
                        handleChangeActionStatus(
                          row.id,
                          e.target.value as EmpathyActionStatus
                        )
                      }
                      className={`px-2.5 py-1 text-xs font-semibold rounded-lg border focus:outline-none ${
                        row.status === 'Terealisasi'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                          : row.status === 'Dalam Proses'
                            ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800 text-blue-700 dark:text-sky-300'
                            : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <option value="Terjadwal">Terjadwal</option>
                      <option value="Dalam Proses">Dalam Proses</option>
                      <option value="Terealisasi">Terealisasi</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Empathy Action Table (>= md) */}
            <div className="hidden md:block border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead className="bg-sky-50/80 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700">
                    <tr className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      <th className="py-2.5 px-3 w-10 text-center">Cek</th>
                      <th className="py-2.5 px-3.5">Aksi Bantuan Karhutla</th>
                      <th className="py-2.5 px-3.5">Target Terukur & Lokasi</th>
                      <th className="py-2.5 px-3.5">Penanggung Jawab</th>
                      <th className="py-2.5 px-3.5">Status</th>
                      <th className="py-2.5 px-3 w-10 text-center">Hapus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {clarificationPlan.empathyActions.map((row) => (
                      <tr
                        key={row.id}
                        className="hover:bg-sky-50/40 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleToggleActionRow(row.id)}
                            className="inline-flex items-center justify-center text-blue-600 dark:text-sky-400 cursor-pointer"
                            aria-label={`Tandai selesai: ${row.actionName}`}
                          >
                            {row.completed ? (
                              <CheckSquare className="w-4 h-4" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-400" />
                            )}
                          </button>
                        </td>
                        <td className="py-3 px-3.5 font-semibold text-slate-900 dark:text-white">
                          {row.actionName}
                        </td>
                        <td className="py-3 px-3.5 font-mono text-slate-600 dark:text-slate-300">
                          {row.measurableTarget}
                        </td>
                        <td className="py-3 px-3.5 text-slate-700 dark:text-slate-200">
                          {row.pic}
                        </td>
                        <td className="py-3 px-3.5">
                          <select
                            aria-label={`Status untuk ${row.actionName}`}
                            value={row.status}
                            onChange={(e) =>
                              handleChangeActionStatus(
                                row.id,
                                e.target.value as EmpathyActionStatus
                              )
                            }
                            className={`px-2.5 py-1 text-xs font-semibold rounded-lg border focus:outline-none ${
                              row.status === 'Terealisasi'
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                                : row.status === 'Dalam Proses'
                                  ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800 text-blue-700 dark:text-sky-300'
                                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <option value="Terjadwal">Terjadwal</option>
                            <option value="Dalam Proses">Dalam Proses</option>
                            <option value="Terealisasi">Terealisasi</option>
                          </select>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveActionRow(row.id)}
                            className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                            aria-label={`Hapus ${row.actionName}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Add New Measurable Empathy Action Row */}
            <form
              onSubmit={handleAddActionRow}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2"
            >
              <input
                type="text"
                value={newActionName}
                onChange={(e) => setNewActionName(e.target.value)}
                placeholder="Nama aksi bantuan baru..."
                className="sm:col-span-4 px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                placeholder="Target terukur & lokasi (mis. 500 paket · Jambi)..."
                className="sm:col-span-4 px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={newPic}
                onChange={(e) => setNewPic(e.target.value)}
                placeholder="Penanggung jawab..."
                className="sm:col-span-2 px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="sm:col-span-2 px-3 py-2 text-xs font-semibold bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-blue-700 dark:text-sky-300 hover:bg-sky-100 rounded-xl inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Aksi</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSubStepChange('aktivasi')}
                className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer"
              >
                Kembali ke Aktivasi Tim
              </button>
              <button
                type="button"
                onClick={() => onSubStepChange('eksekusi')}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white text-sm font-semibold rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Lanjut ke Eksekusi Publikasi & Aksi Bantuan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-STEP 3: Eksekusi Publikasi & Aksi Bantuan Karhutla */}
      {subStep === 'eksekusi' && (
        <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-6 space-y-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Eksekusi Publikasi & Aksi Bantuan Karhutla
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tinjau surat klarifikasi lengkap (Pembukaan, Isi, Penutup) serta
              pilih kanal publikasi dan konfirmasi penyaluran bantuan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 p-5 rounded-2xl bg-sky-50/50 dark:bg-slate-800/60 border border-sky-200/80 dark:border-slate-700 space-y-4">
              <p className="text-xs font-semibold text-blue-700 dark:text-sky-400">
                Pratinjau Pernyataan Klarifikasi Resmi
              </p>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {clarificationPlan.headline}
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <p>{clarificationPlan.opening}</p>
                <p>{clarificationPlan.body}</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {clarificationPlan.closing}
                </p>
              </div>

              <div className="pt-3 border-t border-sky-200/70 dark:border-slate-700 space-y-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  Ringkasan Aksi Bantuan Karhutla Terukur (
                  {clarificationPlan.empathyActions.length} Program):
                </p>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {clarificationPlan.empathyActions.map((act) => (
                    <li
                      key={act.id}
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <span>
                        • <strong>{act.actionName}</strong> ({act.measurableTarget})
                      </span>
                      <span className="font-mono text-[11px] text-blue-700 dark:text-sky-400">
                        {act.pic} · {act.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Pilih Kanal Publikasi Klarifikasi
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(['Instagram', 'TikTok', 'X'] as Platform[]).map((plat) => {
                    const checked = selectedChannels.includes(plat);
                    return (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => toggleChannel(plat)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-xl border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 shrink-0" />
                        )}
                        <span>{plat}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setIncludePressRelease((prev) => !prev)}
                    className={`px-3 py-2.5 text-xs font-medium rounded-xl border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                      includePressRelease
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                    }`}
                  >
                    {includePressRelease ? (
                      <CheckSquare className="w-4 h-4 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 shrink-0" />
                    )}
                    <span>Siaran Pers</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAidConfirmed((prev) => !prev)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                  aidConfirmed
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {aidConfirmed ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="text-xs">
                  <p className="font-semibold">
                    Konfirmasi Eksekusi Aksi Bantuan Karhutla
                  </p>
                  <p className="opacity-80 mt-0.5">
                    Tim lapangan dan mitra relawan siap melaksanakan seluruh
                    program bantuan pada tabel aksi.
                  </p>
                </div>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSubStepChange('formula')}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer"
            >
              Kembali Edit Formula
            </button>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              {(selectedChannels.length === 0 || !aidConfirmed) && (
                <span className="text-[11px] text-amber-600 dark:text-amber-400">
                  Pilih minimal 1 kanal & centang konfirmasi bantuan
                </span>
              )}
              <button
                type="button"
                disabled={selectedChannels.length === 0 || !aidConfirmed}
                onClick={() => {
                  onExecutePublication(selectedChannels, includePressRelease);
                  onSubStepChange('evaluasi');
                }}
                className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all inline-flex items-center justify-center gap-2 ${
                  selectedChannels.length === 0 || !aidConfirmed
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white cursor-pointer'
                }`}
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Eksekusi Publikasi & Aksi Bantuan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-STEP 4: Cek Efektivitas & Evaluasi */}
      {subStep === 'evaluasi' && (
        <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-6 space-y-6 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Cek Efektivitas — Evaluasi Perubahan Sentimen
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Pantau apakah sentimen negatif mengalami penurunan setelah eksekusi
                publikasi klarifikasi dan aksi bantuan karhutla.
              </p>
            </div>
            {executionState.executedAt && (
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                Dieksekusi: {executionState.executedAt}
              </span>
            )}
          </div>

          <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200/80 dark:border-slate-700 space-y-3">
            <p className="text-xs font-semibold text-blue-700 dark:text-sky-400">
              Pilih Hasil Evaluasi Pemantauan Pascatindakan:
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSetEvaluationOutcome('decreased')}
                className={`px-4 py-2.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  evaluationOutcome === 'decreased'
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Ya — Sentimen Negatif Menurun (65% → 28%)</span>
              </button>
              <button
                type="button"
                onClick={() => onSetEvaluationOutcome('not_decreased')}
                className={`px-4 py-2.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  evaluationOutcome === 'not_decreased'
                    ? 'bg-red-600 border-red-600 text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-red-500'
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Tidak — Sentimen Negatif Belum Menurun (65% → 62%)</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sebelum Tindakan Humas
              </p>
              <div className="space-y-2.5 text-xs font-mono tabular-nums">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-sans font-medium text-red-600 dark:text-red-400">
                      Negatif
                    </span>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      {sentimentStats.negatif}%
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full"
                      style={{width: `${sentimentStats.negatif}%`}}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-sans font-medium text-indigo-600 dark:text-indigo-400">
                      Netral
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {sentimentStats.netral}%
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-400 rounded-full"
                      style={{width: `${sentimentStats.netral}%`}}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-sans font-medium text-cyan-700 dark:text-cyan-400">
                      Positif
                    </span>
                    <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                      {sentimentStats.positif}%
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full"
                      style={{width: `${sentimentStats.positif}%`}}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sesudah Publikasi & Aksi Bantuan
              </p>
              {evaluationOutcome === 'pending' ? (
                <div className="h-28 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400 text-center">
                  Pilih hasil pemantauan di atas untuk melihat perbandingan
                  efektivitas.
                </div>
              ) : (
                <div className="space-y-2.5 text-xs font-mono tabular-nums">
                  {(() => {
                    const after =
                      evaluationOutcome === 'decreased'
                        ? {negatif: 28, netral: 24, positif: 48}
                        : {negatif: 62, netral: 18, positif: 20};
                    return (
                      <>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="font-sans font-medium text-red-600 dark:text-red-400">
                              Negatif
                            </span>
                            <span className="font-bold text-red-600 dark:text-red-400">
                              {after.negatif}% (
                              {after.negatif - sentimentStats.negatif > 0
                                ? `+${after.negatif - sentimentStats.negatif}`
                                : after.negatif - sentimentStats.negatif}
                              %)
                            </span>
                          </div>
                          <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-red-500 rounded-full"
                              style={{width: `${after.negatif}%`}}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="font-sans font-medium text-indigo-600 dark:text-indigo-400">
                              Netral
                            </span>
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                              {after.netral}%
                            </span>
                          </div>
                          <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-400 rounded-full"
                              style={{width: `${after.netral}%`}}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="font-sans font-medium text-cyan-700 dark:text-cyan-400">
                              Positif
                            </span>
                            <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                              {after.positif}%
                            </span>
                          </div>
                          <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-cyan-500 rounded-full"
                              style={{width: `${after.positif}%`}}
                            />
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>

          {evaluationOutcome === 'decreased' && (
            <div className="p-5 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  Sentimen Negatif Menurun Signifikan
                </p>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  Respon publik membaik pascaklarifikasi dan penyaluran bantuan
                  karhutla. Lanjutkan dengan pembuatan Laporan Pemulihan Citra.
                </p>
              </div>
              <button
                type="button"
                onClick={onCreateRecoveryReport}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Buat Laporan Pemulihan Citra</span>
              </button>
            </div>
          )}

          {evaluationOutcome === 'not_decreased' && (
            <div className="p-5 rounded-xl bg-red-50/90 dark:bg-red-950/50 border border-red-200 dark:border-red-800 space-y-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-red-900 dark:text-red-200">
                  Sentimen Negatif Belum Menurun — Lakukan Revaluasi Strategi
                </p>
                <p className="text-xs text-red-800 dark:text-red-300">
                  Sentimen negatif masih di atas ambang aman (62%). Catat arahan
                  evaluasi untuk merevisi formula klarifikasi dan tabel aksi empati
                  bencana.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-red-900 dark:text-red-200 mb-1">
                  Catatan Evaluasi & Arahan Revisi Strategi
                </label>
                <textarea
                  rows={2}
                  value={revaluationInput}
                  onChange={(e) => setRevaluationInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-red-200 dark:border-red-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onReevaluateStrategy(revaluationInput)}
                  className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Revaluasi Strategi & Revisi Klarifikasi</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal Pengarahan Tim */}
      {showBriefingModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefing-title"
          onClick={() => setShowBriefingModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 rounded-2xl max-w-xl w-full p-5 sm:p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3
                  id="briefing-title"
                  className="text-base font-bold text-slate-900 dark:text-white"
                >
                  Pengarahan Tim Krisis Humas
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Pembagian peran dan standar komunikasi darurat isu Karhutla
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBriefingModal(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Tutup pengarahan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {PR_TEAM_BRIEFING.map((item) => (
                <div
                  key={item.role}
                  className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200/70 dark:border-slate-700"
                >
                  <p className="text-xs font-bold text-blue-700 dark:text-sky-400">
                    {item.role}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.responsibility}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowBriefingModal(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                Tutup Pengarahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
