import React, {useMemo, useRef, useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  FileCheck2,
  Plus,
  Search,
  ShieldAlert,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  KeywordTopic,
  Platform,
  Sentiment,
  SocialPost,
  TrendPoint,
} from '../types/crisis';
import {AnimatedCounter} from './AnimatedCounter';
import {SentimentTrendChart} from './SentimentTrendChart';

interface AnalysisViewProps {
  posts: SocialPost[];
  totalVolume: number;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  sentimentStats: {
    positif: number;
    netral: number;
    negatif: number;
  };
  crisisThreshold: number;
  enabledPlatforms: Platform[];
  isTrendingCrisis: boolean;
  isCrisis: boolean;
  trendData: TrendPoint[];
  onAddPost: (post: Omit<SocialPost, 'id' | 'timestamp' | 'engagement'>) => void;
  onActivateTeamAndGo: () => void;
  onSaveRoutineReport: () => void;
  teamActivated: boolean;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({
  posts,
  totalVolume,
  searchQuery,
  onSearchQueryChange,
  sentimentStats,
  crisisThreshold,
  enabledPlatforms,
  isTrendingCrisis,
  isCrisis,
  trendData,
  onAddPost,
  onActivateTeamAndGo,
  onSaveRoutineReport,
  teamActivated,
}) => {
  const [platformFilter, setPlatformFilter] = useState<'Semua' | Platform>('Semua');
  const [keywordFilter, setKeywordFilter] = useState<'Semua' | KeywordTopic>(
    'Semua'
  );
  const [sentimentFilter, setSentimentFilter] = useState<'Semua' | Sentiment>(
    'Semua'
  );
  const [showAddForm, setShowAddForm] = useState(false);

  const [analysisTriggered, setAnalysisTriggered] = useState<boolean>(true);
  const [analysisHighlight, setAnalysisHighlight] = useState<boolean>(false);
  const [collectionNotice, setCollectionNotice] = useState<string | null>(null);
  const analysisPanelRef = useRef<HTMLDivElement | null>(null);

  const [newAuthor, setNewAuthor] = useState('@pengguna_baru');
  const [newPlatform, setNewPlatform] = useState<Platform>('Instagram');
  const [newKeyword, setNewKeyword] = useState<KeywordTopic>('Karhutla');
  const [newInfoCategory, setNewInfoCategory] = useState('Kritik Empati Konten');
  const [newSentiment, setNewSentiment] = useState<Sentiment>('Negatif');
  const [newContent, setNewContent] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (!enabledPlatforms.includes(post.platform)) return false;
      if (platformFilter !== 'Semua' && post.platform !== platformFilter)
        return false;
      if (keywordFilter !== 'Semua' && post.keyword !== keywordFilter) return false;
      if (sentimentFilter !== 'Semua' && post.sentiment !== sentimentFilter)
        return false;
      if (q) {
        const matchText =
          post.content.toLowerCase().includes(q) ||
          post.author.toLowerCase().includes(q) ||
          post.keyword.toLowerCase().includes(q) ||
          post.infoCategory.toLowerCase().includes(q) ||
          post.platform.toLowerCase().includes(q);
        if (!matchText) return false;
      }
      return true;
    });
  }, [
    posts,
    enabledPlatforms,
    platformFilter,
    keywordFilter,
    sentimentFilter,
    searchQuery,
  ]);

  const isFilteredSubset =
    platformFilter !== 'Semua' ||
    keywordFilter !== 'Semua' ||
    sentimentFilter !== 'Semua' ||
    searchQuery.trim().length > 0;

  const displayedSentimentStats = useMemo(() => {
    if (!isFilteredSubset || filteredPosts.length === 0) {
      return sentimentStats;
    }
    const total = filteredPosts.length;
    const pos = filteredPosts.filter((p) => p.sentiment === 'Positif').length;
    const neu = filteredPosts.filter((p) => p.sentiment === 'Netral').length;
    const positif = Math.round((pos / total) * 100);
    const netral = Math.round((neu / total) * 100);
    const negatif = Math.max(0, 100 - positif - netral);
    return {positif, netral, negatif};
  }, [isFilteredSubset, filteredPosts, sentimentStats]);

  const displayedIsCrisis =
    displayedSentimentStats.negatif > crisisThreshold || isTrendingCrisis;

  const handleCollectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalysisTriggered(false);
    setCollectionNotice(
      `Pengumpulan data selesai: ${filteredPosts.length} data komentar dan postingan berhasil dikumpulkan.`
    );
  };

  const handleQuickKeyword = (kw: 'Semua' | KeywordTopic) => {
    setKeywordFilter(kw);
    if (kw === 'Semua') {
      onSearchQueryChange('');
    } else {
      onSearchQueryChange(kw);
    }
    setAnalysisTriggered(false);
    setCollectionNotice(null);
  };

  const handleProceedToSentimentAnalysis = () => {
    if (filteredPosts.length === 0) return;
    setAnalysisTriggered(true);
    setAnalysisHighlight(true);
    setCollectionNotice(null);
    analysisPanelRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
    window.setTimeout(() => setAnalysisHighlight(false), 1600);
  };

  const handleDownloadCsv = () => {
    const headers = [
      'ID',
      'Akun',
      'Sumber Media Sosial',
      'Kata Kunci',
      'Kategori Informasi',
      'Sentimen',
      'Waktu',
      'Isi Komentar/Postingan',
    ];
    const rows = filteredPosts.map((p) => [
      p.id,
      `"${p.author.replace(/"/g, '""')}"`,
      p.platform,
      p.keyword,
      `"${p.infoCategory.replace(/"/g, '""')}"`,
      p.sentiment,
      `"${p.timestamp}"`,
      `"${p.content.replace(/"/g, '""')}"`,
    ]);
    const csvContent = [
      headers.join(','),
      ...rows.map((r) => r.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'data-sentimen-ria-ricis-karhutla.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmitNewPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    onAddPost({
      author: newAuthor.trim() || '@pengguna_publik',
      platform: newPlatform,
      keyword: newKeyword,
      infoCategory: newInfoCategory,
      sentiment: newSentiment,
      content: newContent.trim(),
    });
    setNewContent('');
    setShowAddForm(false);
    setAnalysisTriggered(false);
  };

  const resetFilters = () => {
    setPlatformFilter('Semua');
    setKeywordFilter('Semua');
    setSentimentFilter('Semua');
    onSearchQueryChange('');
    setCollectionNotice(null);
    setAnalysisTriggered(true);
  };

  const sentimentColorClass = (sentiment: Sentiment) => {
    if (sentiment === 'Positif')
      return 'text-cyan-700 dark:text-cyan-400';
    if (sentiment === 'Negatif')
      return 'text-red-600 dark:text-red-400';
    return 'text-indigo-600 dark:text-indigo-400';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Pengumpulan Data Komentar & Postingan Media Sosial */}
        <div className="lg:col-span-7 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-[0_8px_30px_rgba(37,99,235,0.05)]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white">
                Pengumpulan Data Komentar & Postingan
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Telusuri percakapan publik berdasarkan kata kunci “Ria Ricis” dan
                “Karhutla” dari berbagai media sosial.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="px-3.5 py-2 text-xs font-semibold bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 text-blue-700 dark:text-sky-300 border border-sky-200 dark:border-slate-700 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showAddForm ? 'Tutup Form' : 'Tambah Data'}</span>
            </button>
          </div>

          {showAddForm && (
            <form
              onSubmit={handleSubmitNewPost}
              className="p-4 rounded-2xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200 dark:border-slate-700 space-y-3"
            >
              <p className="text-xs font-semibold text-blue-700 dark:text-sky-300">
                Tambah Entri Komentar / Postingan Baru
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                    Nama Akun
                  </label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="@nama_akun"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                    Sumber Media Sosial
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as Platform)}
                    className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="X">X</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                    Kata Kunci
                  </label>
                  <select
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value as KeywordTopic)}
                    className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Ria Ricis">Ria Ricis</option>
                    <option value="Karhutla">Karhutla</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                    Kategori Informasi
                  </label>
                  <select
                    value={newInfoCategory}
                    onChange={(e) => setNewInfoCategory(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Kritik Empati Konten">
                      Kritik Empati Konten
                    </option>
                    <option value="Aspirasi Bantuan Karhutla">
                      Aspirasi Bantuan Karhutla
                    </option>
                    <option value="Desakan Klarifikasi">
                      Desakan Klarifikasi
                    </option>
                    <option value="Apresiasi & Dukungan">
                      Apresiasi & Dukungan
                    </option>
                    <option value="Informasi & Pantauan">
                      Informasi & Pantauan
                    </option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                  Kategori Sentimen
                </label>
                <select
                  value={newSentiment}
                  onChange={(e) => setNewSentiment(e.target.value as Sentiment)}
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Positif">Positif</option>
                  <option value="Netral">Netral</option>
                  <option value="Negatif">Negatif</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 dark:text-slate-300 mb-1">
                  Isi Komentar / Postingan
                </label>
                <textarea
                  rows={2}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tulis isi komentar atau postingan terkait Ria Ricis / Karhutla..."
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg cursor-pointer"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          )}

          {/* Source Selection (Instagram, TikTok, X) & Keyword Presets */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100/90 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-full"
                role="tablist"
                aria-label="Pilihan sumber data media sosial"
              >
                {(['Semua', 'Instagram', 'TikTok', 'X'] as const).map((plat) => {
                  const isDisabled =
                    plat !== 'Semua' && !enabledPlatforms.includes(plat);
                  return (
                    <button
                      key={plat}
                      type="button"
                      role="tab"
                      disabled={isDisabled}
                      aria-selected={platformFilter === plat}
                      onClick={() => {
                        setPlatformFilter(plat);
                        setAnalysisTriggered(false);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isDisabled
                          ? 'text-slate-400 cursor-not-allowed'
                          : platformFilter === plat
                            ? 'bg-blue-600 text-white shadow-sm cursor-pointer'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer'
                      }`}
                    >
                      {plat}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100/90 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-full">
                {(['Semua', 'Ria Ricis', 'Karhutla'] as const).map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => handleQuickKeyword(kw)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      keywordFilter === kw
                        ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-sky-400 shadow-sm font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {kw === 'Semua' ? 'Semua Kata Kunci' : `"${kw}"`}
                  </button>
                ))}
              </div>
            </div>

            {/* Keyword Search Input + Collect Button */}
            <form
              onSubmit={handleCollectSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  aria-label="Masukkan kata kunci pencarian"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchQueryChange(e.target.value);
                    setAnalysisTriggered(false);
                  }}
                  placeholder='Masukkan kata kunci "Ria Ricis" atau "Karhutla"...'
                  className="w-full pl-9 pr-8 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      onSearchQueryChange('');
                      setKeywordFilter('Semua');
                    }}
                    aria-label="Bersihkan kata kunci"
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                aria-label="Filter sentimen"
                value={sentimentFilter}
                onChange={(e) =>
                  setSentimentFilter(e.target.value as 'Semua' | Sentiment)
                }
                className="px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Semua">Semua Sentimen</option>
                <option value="Positif">Sentimen: Positif</option>
                <option value="Netral">Sentimen: Netral</option>
                <option value="Negatif">Sentimen: Negatif</option>
              </select>

              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(37,99,235,0.28)] text-white text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Database className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kumpulkan Data</span>
              </button>
            </form>
          </div>

          {/* Collected Count Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-b border-slate-200/80 dark:border-slate-800 pb-2.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
              Jumlah data berhasil dikumpulkan:{' '}
              <span className="font-mono text-blue-700 dark:text-sky-400">
                {filteredPosts.length}
              </span>{' '}
              data
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-2 font-mono">
                (Total pantauan: {totalVolume.toLocaleString('id-ID')} postingan)
              </span>
            </p>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Instagram · TikTok · X
            </span>
          </div>

          {collectionNotice && (
            <div
              className="px-3.5 py-2.5 rounded-xl bg-sky-50/90 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-xs text-slate-800 dark:text-sky-100 font-medium"
              role="status"
            >
              {collectionNotice}
            </div>
          )}

          {/* Data Table / Mobile List / Empty State */}
          {filteredPosts.length === 0 ? (
            <div className="py-14 px-4 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Data belum tersedia
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                Tidak ditemukan komentar atau postingan untuk kata kunci atau
                sumber media sosial yang dipilih. Silakan masukkan kata kunci “Ria
                Ricis” atau “Karhutla”.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-1 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
              >
                Tampilkan Semua Data
              </button>
            </div>
          ) : (
            <>
              {/* Mobile Card List (< md) */}
              <div className="md:hidden space-y-2.5 max-h-[430px] overflow-y-auto pr-0.5">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-blue-700 dark:text-sky-400">
                        {post.platform} · {post.author}
                      </span>
                      {analysisTriggered ? (
                        <span
                          className={`font-semibold ${sentimentColorClass(
                            post.sentiment
                          )}`}
                        >
                          {post.sentiment}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium">
                          Menunggu Analisis
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-900 dark:text-slate-100 leading-snug">
                      {post.content}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        {post.infoCategory} · Kata Kunci: {post.keyword}
                      </span>
                      <span className="font-mono tabular-nums">
                        {post.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop / Tablet Table (>= md) */}
              <div className="hidden md:block border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden">
                <div className="max-h-[430px] overflow-auto">
                  <table className="w-full min-w-[600px] text-left border-collapse">
                    <thead className="bg-sky-50/80 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10 backdrop-blur-md">
                      <tr className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        <th className="py-2.5 px-3.5">
                          Isi Komentar / Postingan
                        </th>
                        <th className="py-2.5 px-3 whitespace-nowrap">
                          Sumber Media Sosial
                        </th>
                        <th className="py-2.5 px-3 whitespace-nowrap">
                          Kategori Informasi
                        </th>
                        <th className="py-2.5 px-3 whitespace-nowrap text-right">
                          Sentimen
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {filteredPosts.map((post) => (
                        <tr
                          key={post.id}
                          className="hover:bg-sky-50/90 dark:hover:bg-slate-800/80 transition-colors align-top"
                        >
                          <td className="py-3 px-3.5">
                            <p className="text-sm text-slate-900 dark:text-slate-100 leading-snug">
                              {post.content}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="font-medium text-slate-700 dark:text-slate-200">
                                {post.author}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>Kata Kunci: {post.keyword}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {post.timestamp}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap font-semibold text-blue-700 dark:text-sky-400">
                            {post.platform}
                          </td>
                          <td className="py-3 px-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            {post.infoCategory}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap text-right">
                            {analysisTriggered ? (
                              <span
                                className={`font-semibold text-xs ${sentimentColorClass(
                                  post.sentiment
                                )}`}
                              >
                                {post.sentiment}
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-400 font-medium">
                                Menunggu Analisis
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Action Bar: Continue to Sentiment Analysis */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {filteredPosts.length > 0
                ? 'Lanjutkan hasil pengumpulan ke tahap analisis sentimen publik.'
                : 'Kumpulkan data terlebih dahulu untuk melanjutkan ke analisis sentimen.'}
            </p>
            <button
              type="button"
              disabled={filteredPosts.length === 0}
              onClick={handleProceedToSentimentAnalysis}
              className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
                filteredPosts.length === 0
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(37,99,235,0.3)] text-white shadow-[0_6px_18px_rgba(37,99,235,0.2)] cursor-pointer'
              }`}
            >
              <span>Lanjut ke Analisis Sentimen</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Column: Analisis Sentimen Publik */}
        <div
          ref={analysisPanelRef}
          className={`lg:col-span-5 space-y-5 transition-all rounded-2xl ${
            analysisHighlight
              ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-950'
              : ''
          }`}
        >
          <div className="rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-sky-200/70 dark:border-slate-800 p-5 shadow-[0_8px_30px_rgba(37,99,235,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/90 hover:shadow-[0_14px_36px_rgba(37,99,235,0.14)]">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              Analisis Sentimen Publik
            </h2>
            <SentimentTrendChart data={trendData} compact />
          </div>

          <div
            className={`rounded-2xl backdrop-blur-xl border p-5 space-y-4 shadow-[0_8px_30px_rgba(37,99,235,0.05)] transition-all duration-200 hover:-translate-y-1 ${
              displayedIsCrisis
                ? 'bg-red-50/85 dark:bg-red-950/45 border-red-300 dark:border-red-800 hover:border-red-400 hover:shadow-[0_14px_36px_rgba(220,38,38,0.18)]'
                : 'bg-white/85 dark:bg-slate-900/85 border-sky-200/70 dark:border-slate-800 hover:border-sky-400/90 hover:shadow-[0_14px_36px_rgba(37,99,235,0.14)]'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {isFilteredSubset
                    ? `Hasil Analisis (${filteredPosts.length} Data Terpilih)`
                    : 'Evaluasi Ambang Batas Krisis'}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Sentimen Negatif
                  </span>
                  <span
                    className={`text-3xl font-bold font-mono ${
                      displayedIsCrisis
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    <AnimatedCounter
                      value={displayedSentimentStats.negatif}
                      suffix="%"
                    />
                  </span>
                </div>
                {displayedIsCrisis ? (
                  <p className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-1.5 pt-1">
                    <AlertTriangle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Perlu Tindakan!</span>
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 pt-1">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Tidak Krisis (Simpan Laporan Rutin)</span>
                  </p>
                )}
              </div>

              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${
                  displayedIsCrisis
                    ? 'bg-red-100/80 dark:bg-red-900/50 border-red-200 dark:border-red-800 text-red-600 dark:text-red-300'
                    : 'bg-sky-50 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-blue-600 dark:text-sky-400'
                }`}
              >
                <TrendingUp className="w-6 h-6" aria-hidden="true" />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 grid grid-cols-3 gap-2 text-center text-xs font-mono tabular-nums">
              <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 font-sans">
                  Positif
                </p>
                <p className="font-bold text-cyan-700 dark:text-cyan-400 text-sm mt-0.5">
                  {displayedSentimentStats.positif}%
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 font-sans">
                  Netral
                </p>
                <p className="font-bold text-indigo-600 dark:text-indigo-400 text-sm mt-0.5">
                  {displayedSentimentStats.netral}%
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 font-sans">
                  Tren Krisis
                </p>
                <p className="font-bold text-slate-900 dark:text-white text-sm font-sans mt-0.5">
                  {isTrendingCrisis ? 'Ya' : 'Tidak'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={filteredPosts.length === 0}
                className={`flex-1 py-2.5 px-4 text-xs font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
                  filteredPosts.length === 0
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-800 dark:text-slate-100 cursor-pointer'
                }`}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Unduh Data</span>
              </button>

              {isCrisis ? (
                <button
                  type="button"
                  onClick={onActivateTeamAndGo}
                  className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {teamActivated ? 'Ke Ruang Penanganan' : 'Aktifkan Tim Krisis'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onSaveRoutineReport}
                  className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan Laporan Rutin</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
