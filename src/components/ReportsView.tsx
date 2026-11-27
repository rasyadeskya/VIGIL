import React, {useMemo, useState} from 'react';
import {
  CheckCircle2,
  Download,
  FileCheck2,
  FileText,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {CrisisReport} from '../types/crisis';

interface ReportsViewProps {
  reports: CrisisReport[];
  selectedReportId: string | null;
  onSelectReport: (id: string) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  reports,
  selectedReportId,
  onSelectReport,
}) => {
  const [typeFilter, setTypeFilter] = useState<'all' | 'recovery' | 'routine'>(
    'all'
  );

  const filteredReports = useMemo(() => {
    if (typeFilter === 'all') return reports;
    return reports.filter((r) => r.type === typeFilter);
  }, [reports, typeFilter]);

  const activeReport =
    reports.find((r) => r.id === selectedReportId) ?? filteredReports[0] ?? null;

  const handleDownloadReport = (report: CrisisReport) => {
    const lines = [
      '============================================================',
      'VIGIL — PR CRISIS MONITORING CENTER',
      'LAPORAN RESMI HUMAS · DETECT EARLY. RESPOND STRATEGICALLY.',
      '============================================================',
      `ID Laporan      : ${report.id}`,
      `Jenis Laporan   : ${
        report.type === 'recovery'
          ? 'Laporan Pemulihan Citra'
          : 'Laporan Pemantauan Rutin Harian'
      }`,
      `Judul           : ${report.title}`,
      `Tanggal Dibuat  : ${report.createdAt}`,
      `Kategori        : ${report.scenarioLabel}`,
      `Total Postingan : ${report.totalPosts.toLocaleString('id-ID')}`,
      '',
      '--- SENTIMEN AWAL ---',
      `Positif : ${report.sentimentBefore.positif}%`,
      `Netral  : ${report.sentimentBefore.netral}%`,
      `Negatif : ${report.sentimentBefore.negatif}%`,
    ];

    if (report.sentimentAfter) {
      lines.push(
        '',
        '--- SENTIMEN SETELAH TINDAKAN (EVALUASI) ---',
        `Positif : ${report.sentimentAfter.positif}%`,
        `Netral  : ${report.sentimentAfter.netral}%`,
        `Negatif : ${report.sentimentAfter.negatif}%`
      );
    }

    if (report.type === 'recovery') {
      lines.push(
        '',
        '--- TINDAKAN PENANGANAN KRISIS ---',
        `Tim Krisis Diaktifkan : ${report.teamActivated ? 'Ya' : 'Tidak'}`,
        `Penahanan Postingan   : ${report.postsHeld ? 'Ya' : 'Tidak'}`,
        `Revisi Strategi       : ${report.revisionRounds ?? 0} kali`,
        `Judul Klarifikasi     : ${report.clarificationHeadline ?? '-'}`,
        `Aksi Bantuan Karhutla : ${report.empathyAction ?? '-'}`,
        `Kanal Publikasi       : ${(report.channelsUsed ?? []).join(', ') || '-'}`
      );
    }

    lines.push('', '--- RINGKASAN & KESIMPULAN ---', report.summary);

    const blob = new Blob([lines.join('\n')], {type: 'text/plain;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${report.id.toLowerCase()}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            Laporan Pemantauan & Pemulihan Citra
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Arsip Laporan Rutin Harian dan Laporan Pemulihan Citra Humas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100/90 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-full">
          {(
            [
              {id: 'all', label: 'Semua'},
              {id: 'recovery', label: 'Pemulihan Citra'},
              {id: 'routine', label: 'Rutin Harian'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                typeFilter === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
          {filteredReports.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
              Belum ada laporan untuk kategori ini.
            </div>
          ) : (
            filteredReports.map((report) => {
              const isSelected = activeReport?.id === report.id;
              return (
                <button
                  key={report.id}
                  type="button"
                  onClick={() => onSelectReport(report.id)}
                  className={`w-full p-4 text-left transition-colors cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-sky-50/90 dark:bg-slate-800'
                      : 'hover:bg-sky-50/40 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      report.type === 'recovery'
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-sky-50 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-blue-700 dark:text-sky-400'
                    }`}
                  >
                    {report.type === 'recovery' ? (
                      <ShieldCheck className="w-5 h-5" />
                    ) : (
                      <FileText className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          report.type === 'recovery'
                            ? 'text-blue-700 dark:text-sky-400'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {report.type === 'recovery'
                          ? 'Laporan Pemulihan Citra'
                          : 'Laporan Rutin Harian'}
                      </span>
                      <span className="font-mono text-slate-400">
                        {report.id}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                      {report.title}
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {report.createdAt} · Negatif awal{' '}
                      {report.sentimentBefore.negatif}%
                      {report.sentimentAfter
                        ? ` → ${report.sentimentAfter.negatif}%`
                        : ''}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-4 sm:p-6 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
          {!activeReport ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Pilih salah satu laporan di sebelah kiri untuk melihat detailnya.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-700 dark:text-sky-400">
                      {activeReport.type === 'recovery'
                        ? 'Laporan Pemulihan Citra'
                        : 'Laporan Pemantauan Rutin Harian'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{activeReport.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activeReport.createdAt}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {activeReport.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadReport(activeReport)}
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh Laporan</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
                <div className="p-3.5 rounded-xl bg-sky-50/60 dark:bg-slate-800/70 border border-sky-100 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Volume Postingan
                  </p>
                  <p className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
                    {activeReport.totalPosts.toLocaleString('id-ID')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {activeReport.scenarioLabel}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-sky-50/60 dark:bg-slate-800/70 border border-sky-100 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sentimen Awal
                  </p>
                  <p className="text-xl font-bold font-mono text-red-600 dark:text-red-400 mt-1">
                    {activeReport.sentimentBefore.negatif}% Negatif
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    Positif {activeReport.sentimentBefore.positif}% · Netral{' '}
                    {activeReport.sentimentBefore.netral}%
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-sky-50/60 dark:bg-slate-800/70 border border-sky-100 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeReport.sentimentAfter
                      ? 'Sentimen Pascatindakan'
                      : 'Status Kondisi'}
                  </p>
                  {activeReport.sentimentAfter ? (
                    <>
                      <p className="text-xl font-bold font-mono text-cyan-700 dark:text-cyan-400 mt-1">
                        {activeReport.sentimentAfter.negatif}% Negatif
                      </p>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        Positif {activeReport.sentimentAfter.positif}% · Netral{' '}
                        {activeReport.sentimentAfter.netral}%
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-base font-bold text-emerald-700 dark:text-emerald-400 mt-1 inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Rutin Terkendali</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Tidak perlu aktivasi krisis
                      </p>
                    </>
                  )}
                </div>
              </div>

              {activeReport.type === 'recovery' && (
                <div className="p-4 rounded-xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-200/70 dark:border-slate-700 space-y-2.5 text-xs">
                  <p className="font-semibold text-blue-700 dark:text-sky-400 flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4" />
                    <span>Rincian Tindakan Penanganan Krisis</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 dark:text-slate-200">
                    <p>
                      <span className="font-semibold">
                        Aktivasi Tim & Tahan Post:{' '}
                      </span>
                      {activeReport.teamActivated && activeReport.postsHeld
                        ? 'Aktif & Postingan Ditahan'
                        : 'Aktif'}
                    </p>
                    <p>
                      <span className="font-semibold">
                        Putaran Revaluasi Strategi:{' '}
                      </span>
                      {activeReport.revisionRounds ?? 0} kali revisi
                    </p>
                  </div>
                  {activeReport.clarificationHeadline && (
                    <p className="text-slate-700 dark:text-slate-200">
                      <span className="font-semibold">Klarifikasi Resmi: </span>
                      {activeReport.clarificationHeadline}
                    </p>
                  )}
                  {activeReport.empathyAction && (
                    <p className="text-slate-700 dark:text-slate-200">
                      <span className="font-semibold">
                        Aksi Bantuan Karhutla:{' '}
                      </span>
                      {activeReport.empathyAction}
                    </p>
                  )}
                  {activeReport.channelsUsed &&
                    activeReport.channelsUsed.length > 0 && (
                      <p className="text-slate-700 dark:text-slate-200">
                        <span className="font-semibold">Kanal Publikasi: </span>
                        {activeReport.channelsUsed.join(', ')}
                      </p>
                    )}
                </div>
              )}

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  Ringkasan & Kesimpulan Humas
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeReport.summary}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
