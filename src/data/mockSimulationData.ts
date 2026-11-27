import {
  ClarificationPlan,
  CrisisAlertItem,
  CrisisReport,
  MediaArticle,
  NotificationItem,
  SocialPost,
  TimelineEvent,
  TrendPoint,
  TrendingIssueItem,
} from '../types/crisis';
import {
  formatCompactDateTime,
  formatFullDate,
  formatMediumDate,
  formatReportIdDatePart,
  formatShortDayMonth,
  formatTimeHHMM,
  getDaysAgoDate,
} from '../utils/dateFormat';

const minutesAgo = (mins: number): Date =>
  new Date(Date.now() - mins * 60 * 1000);

const hoursFromNow = (hours: number): Date =>
  new Date(Date.now() + hours * 60 * 60 * 1000);

const tsMinutesAgo = (mins: number): string =>
  formatCompactDateTime(minutesAgo(mins));

export const CRISIS_SCENARIO_POSTS: SocialPost[] = [
  {
    id: 'post-c-01',
    author: '@nadia_putri98',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    infoCategory: 'Apresiasi & Dukungan',
    content: 'Terima kasih Kak Ricis sudah membantu!',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(12),
    engagement: 428,
  },
  {
    id: 'post-c-02',
    author: '@warga_riau_peduli',
    platform: 'X',
    keyword: 'Karhutla',
    infoCategory: 'Kritik Empati Konten',
    content: 'Gak punya empati banget, malah dibikin konten',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(15),
    engagement: 1890,
  },
  {
    id: 'post-c-03',
    author: '@budi_santoso.id',
    platform: 'TikTok',
    keyword: 'Ria Ricis',
    infoCategory: 'Informasi & Pantauan',
    content: 'Semoga baik-baik aja',
    sentiment: 'Netral',
    timestamp: tsMinutesAgo(23),
    engagement: 145,
  },
  {
    id: 'post-c-04',
    author: '@komentar_publik24',
    platform: 'X',
    keyword: 'Ria Ricis',
    infoCategory: 'Kritik Empati Konten',
    content: 'Yang penting cuan, bukan perasaan',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(30),
    engagement: 2310,
  },
  {
    id: 'post-c-05',
    author: '@relawan_udara_bersih',
    platform: 'Instagram',
    keyword: 'Karhutla',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Korban kabut asap karhutla butuh masker N95 dan posko medis, bukan thumbnail YouTube dramatis.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(36),
    engagement: 1564,
  },
  {
    id: 'post-c-06',
    author: '@fajar_alam88',
    platform: 'TikTok',
    keyword: 'Karhutla',
    infoCategory: 'Desakan Klarifikasi',
    content:
      'Tolong tim manajemen segera evaluasi kontennya, isu karhutla ini sensitif bagi warga terdampak.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(49),
    engagement: 980,
  },
  {
    id: 'post-c-07',
    author: '@sinta_maharani',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    infoCategory: 'Kritik Empati Konten',
    content:
      'Kalau memang berniat menyalurkan bantuan untuk korban karhutla, sebaiknya fokus di lapangan tanpa perlu gimik berlebihan.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(62),
    engagement: 1120,
  },
  {
    id: 'post-c-08',
    author: '@info_bencana_id',
    platform: 'X',
    keyword: 'Karhutla',
    infoCategory: 'Informasi & Pantauan',
    content:
      'Pantauan tagar terkait Ria Ricis dan karhutla naik drastis dalam 3 jam terakhir di lini masa nasional.',
    sentiment: 'Netral',
    timestamp: tsMinutesAgo(74),
    engagement: 612,
  },
  {
    id: 'post-c-09',
    author: '@ricis_official_fans',
    platform: 'TikTok',
    keyword: 'Ria Ricis',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Semoga klarifikasinya segera keluar dan bantuan logistik untuk warga terdampak asap bisa langsung tersalurkan.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(87),
    engagement: 540,
  },
  {
    id: 'post-c-10',
    author: '@dina_pratiwi07',
    platform: 'X',
    keyword: 'Karhutla',
    infoCategory: 'Desakan Klarifikasi',
    content:
      'Sangat disayangkan bencana karhutla dijadikan latar konten hiburan. Harus ada permintaan maaf terbuka.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(99),
    engagement: 1745,
  },
  {
    id: 'post-c-11',
    author: '@hendra_wijaya',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    infoCategory: 'Informasi & Pantauan',
    content:
      'Menunggu pernyataan resmi dari pihak manajemen terkait video yang beredar hari ini.',
    sentiment: 'Netral',
    timestamp: tsMinutesAgo(112),
    engagement: 290,
  },
  {
    id: 'post-c-12',
    author: '@peduli_sumatera',
    platform: 'TikTok',
    keyword: 'Karhutla',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Warga butuh aksi nyata penanganan asap, jangan jadikan penderitaan korban sebagai tontonan.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(126),
    engagement: 2040,
  },
  {
    id: 'post-c-13',
    author: '@alya_kurnia',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    infoCategory: 'Apresiasi & Dukungan',
    content:
      'Setidaknya niat awalnya ingin menggalang donasi, semoga ke depan tim komunikasinya lebih peka.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(144),
    engagement: 380,
  },
  {
    id: 'post-c-14',
    author: '@pengamat_medsos',
    platform: 'X',
    keyword: 'Ria Ricis',
    infoCategory: 'Kritik Empati Konten',
    content:
      'Kritik publik menguat karena pengemasan narasi dinilai tidak selaras dengan situasi darurat kabut asap.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(162),
    engagement: 1320,
  },
  {
    id: 'post-c-15',
    author: '@ardian_kusuma',
    platform: 'X',
    keyword: 'Karhutla',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Alih-alih bikin konten sensasional, lebih baik gandeng BPBD atau relawan lokal secara langsung.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(179),
    engagement: 890,
  },
  {
    id: 'post-c-16',
    author: '@mira_susanti',
    platform: 'TikTok',
    keyword: 'Ria Ricis',
    infoCategory: 'Apresiasi & Dukungan',
    content:
      'Apapun polemiknya, semoga bantuan masker dan obat tetes mata benar-benar sampai ke warga.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(194),
    engagement: 460,
  },
  {
    id: 'post-c-17',
    author: '@arif_rahman21',
    platform: 'Instagram',
    keyword: 'Karhutla',
    infoCategory: 'Desakan Klarifikasi',
    content:
      'Konten sudah keburu viral, tim PR harus cepat tarik postingan dan beri penjelasan yang tulus.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(212),
    engagement: 1090,
  },
  {
    id: 'post-c-18',
    author: '@linda_novita',
    platform: 'TikTok',
    keyword: 'Karhutla',
    infoCategory: 'Kritik Empati Konten',
    content:
      'Videonya di FYP terkesan kurang peka terhadap kondisi warga yang sedang sesak napas akibat kabut asap.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(226),
    engagement: 840,
  },
  {
    id: 'post-c-19',
    author: '@bagus_pratama',
    platform: 'X',
    keyword: 'Ria Ricis',
    infoCategory: 'Kritik Empati Konten',
    content:
      'Komentar kekecewaan terus bertambah di kolom balasan, sentimen publik memburuk sangat cepat.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(244),
    engagement: 1470,
  },
  {
    id: 'post-c-20',
    author: '@tari_anggraini',
    platform: 'Instagram',
    keyword: 'Karhutla',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Kualitas udara di lokasi karhutla sangat buruk, mohon fokus pada empati dan bantuan kemanusiaan.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(260),
    engagement: 1215,
  },
];

export const NORMAL_SCENARIO_POSTS: SocialPost[] = [
  {
    id: 'post-n-01',
    author: '@nadia_putri98',
    platform: 'Instagram',
    keyword: 'Ria Ricis',
    infoCategory: 'Apresiasi & Dukungan',
    content:
      'Terima kasih Kak Ricis dan tim sudah membagikan masker medis dan air bersih untuk posko karhutla.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(14),
    engagement: 820,
  },
  {
    id: 'post-n-02',
    author: '@warga_palembang',
    platform: 'TikTok',
    keyword: 'Karhutla',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Alhamdulillah bantuan oksigen portabel dan logistik sudah diterima relawan di lapangan.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(42),
    engagement: 1140,
  },
  {
    id: 'post-n-03',
    author: '@budi_santoso.id',
    platform: 'X',
    keyword: 'Ria Ricis',
    infoCategory: 'Informasi & Pantauan',
    content:
      'Semoga kondisi kualitas udara di wilayah terdampak karhutla lekas membaik.',
    sentiment: 'Netral',
    timestamp: tsMinutesAgo(66),
    engagement: 230,
  },
  {
    id: 'post-n-04',
    author: '@komunitas_peduli_riau',
    platform: 'Instagram',
    keyword: 'Karhutla',
    infoCategory: 'Apresiasi & Dukungan',
    content:
      'Dokumentasi penyaluran bantuan kali ini lebih informatif dan menghormati privasi warga.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(94),
    engagement: 640,
  },
  {
    id: 'post-n-05',
    author: '@agus_pratama',
    platform: 'X',
    keyword: 'Karhutla',
    infoCategory: 'Informasi & Pantauan',
    content:
      'Tetap kawal transparansi penyaluran donasi agar tepat sasaran ke titik rawan karhutla.',
    sentiment: 'Netral',
    timestamp: tsMinutesAgo(119),
    engagement: 310,
  },
  {
    id: 'post-n-06',
    author: '@citra_lestari',
    platform: 'TikTok',
    keyword: 'Ria Ricis',
    infoCategory: 'Desakan Klarifikasi',
    content:
      'Masih ada beberapa komentar yang mempertanyakan waktu pengiriman logistik tahap kedua.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(156),
    engagement: 195,
  },
  {
    id: 'post-n-07',
    author: '@relawan_kalimantan',
    platform: 'Instagram',
    keyword: 'Karhutla',
    infoCategory: 'Apresiasi & Dukungan',
    content:
      'Kolaborasi figur publik dengan lembaga kebencanaan lokal sangat membantu penyediaan alat pelindung diri.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(190),
    engagement: 745,
  },
  {
    id: 'post-n-08',
    author: '@hendra_wijaya',
    platform: 'X',
    keyword: 'Ria Ricis',
    infoCategory: 'Informasi & Pantauan',
    content:
      'Laporan harian aktivitas kemanusiaan diunggah secara berkala melalui akun resmi manajemen.',
    sentiment: 'Netral',
    timestamp: tsMinutesAgo(224),
    engagement: 185,
  },
  {
    id: 'post-n-09',
    author: '@sari_dewi99',
    platform: 'TikTok',
    keyword: 'Ria Ricis',
    infoCategory: 'Apresiasi & Dukungan',
    content:
      'Senang melihat langkah nyata yang langsung fokus pada kebutuhan darurat warga.',
    sentiment: 'Positif',
    timestamp: tsMinutesAgo(258),
    engagement: 510,
  },
  {
    id: 'post-n-10',
    author: '@farhan_akbar',
    platform: 'X',
    keyword: 'Karhutla',
    infoCategory: 'Aspirasi Bantuan Karhutla',
    content:
      'Berharap dukungan logistik untuk pemadam kebakaran hutan tidak berhenti setelah isu mereda.',
    sentiment: 'Negatif',
    timestamp: tsMinutesAgo(289),
    engagement: 280,
  },
];

const trendDateAt = (daysAgo: number) => {
  const d = getDaysAgoDate(daysAgo);
  return {
    dateLabel: formatShortDayMonth(d),
    fullDateLabel: formatMediumDate(d),
  };
};

export const CRISIS_TREND_DATA: TrendPoint[] = [
  {...trendDateAt(6), positif: 52, netral: 28, negatif: 20},
  {...trendDateAt(5), positif: 48, netral: 27, negatif: 25},
  {...trendDateAt(4), positif: 42, netral: 26, negatif: 32},
  {...trendDateAt(3), positif: 35, netral: 23, negatif: 42},
  {...trendDateAt(2), positif: 28, netral: 20, negatif: 52},
  {...trendDateAt(1), positif: 23, netral: 18, negatif: 59},
  {...trendDateAt(0), positif: 20, netral: 15, negatif: 65},
];

export const NORMAL_TREND_DATA: TrendPoint[] = [
  {...trendDateAt(6), positif: 50, netral: 28, negatif: 22},
  {...trendDateAt(5), positif: 52, netral: 26, negatif: 22},
  {...trendDateAt(4), positif: 54, netral: 25, negatif: 21},
  {...trendDateAt(3), positif: 55, netral: 24, negatif: 21},
  {...trendDateAt(2), positif: 56, netral: 24, negatif: 20},
  {...trendDateAt(1), positif: 58, netral: 22, negatif: 20},
  {...trendDateAt(0), positif: 58, netral: 22, negatif: 20},
];

export const DEFAULT_CLARIFICATION_PLAN: ClarificationPlan = {
  headline:
    'Pernyataan Klarifikasi Resmi & Komitmen Penanganan Dampak Karhutla',
  opening:
    'Assalamu’alaikum warahmatullahi wabarakatuh. Salam sejahtera bagi kita semua. Kepada seluruh masyarakat Indonesia, khususnya saudara-saudara kami yang tengah menghadapi musibah kebakaran hutan dan lahan (Karhutla) beserta kabut asap, bersama surat terbuka ini kami dari Tim Manajemen dan Humas Ria Ricis menyampaikan perhatian serta kepedulian yang mendalam.',
  body: 'Kami menyadari sepenuhnya bahwa cuplikan konten yang beredar sebelumnya telah menimbulkan ketidaknyamanan serta kekecewaan di tengah situasi darurat bencana. Kami memohon maaf yang setulus-tulusnya atas kekhilafan dalam penyampaian dan pengemasan materi tersebut. Sebagai bentuk tanggung jawab, kami telah menarik seluruh unggahan terkait, menghentikan sementara jadwal publikasi konten hiburan, dan memfokuskan sumber daya tim untuk mendukung penyaluran bantuan kesehatan serta logistik darurat bersama relawan dan mitra kebencanaan setempat.',
  closing:
    'Kami mengucapkan terima kasih atas setiap kritik, saran, dan pengingat yang membangun dari masyarakat. Semoga kondisi kualitas udara dan keselamatan warga di wilayah terdampak Karhutla segera membaik. Hormat kami, Tim Humas & Manajemen Ria Ricis.',
  empathyActions: [
    {
      id: 'act-01',
      completed: true,
      actionName: 'Distribusi Masker Medis N95 & Masker Anak',
      measurableTarget: '5.000 pcs · Kabupaten Pelalawan & Pekanbaru, Riau',
      pic: 'Tim Logistik & Relawan Lapangan',
      status: 'Dalam Proses',
    },
    {
      id: 'act-02',
      completed: false,
      actionName: 'Pengiriman Paket Air Bersih & Obat Tetes Mata',
      measurableTarget: '1.500 paket · Posko Terpadu Palembang',
      pic: 'Koordinator Lapangan Humas',
      status: 'Terjadwal',
    },
    {
      id: 'act-03',
      completed: false,
      actionName: 'Dukungan Tabung Oksigen Portabel & Layanan Kesehatan',
      measurableTarget: '30 tabung & 3 posko · Kalimantan Tengah',
      pic: 'Tim Medis Mitra BPBD',
      status: 'Terjadwal',
    },
    {
      id: 'act-04',
      completed: true,
      actionName: 'Publikasi Laporan Penyaluran Donasi Transparan',
      measurableTarget: '1 laporan berkala/hari tanpa konten gimik',
      pic: 'Divisi Komunikasi Publik',
      status: 'Dalam Proses',
    },
  ],
  revisionCount: 0,
  revisionNote: '',
};

const yesterdayDate = getDaysAgoDate(1);
const twoDaysAgoDate = getDaysAgoDate(2);

export const INITIAL_REPORTS: CrisisReport[] = [
  {
    id: `RPT-${formatReportIdDatePart(yesterdayDate)}`,
    type: 'routine',
    title: `Laporan Pemantauan Rutin Harian — ${formatFullDate(yesterdayDate)}`,
    createdAt: `${formatMediumDate(yesterdayDate)} · 21:00`,
    scenarioLabel: 'Pemantauan Harian',
    totalPosts: 840,
    sentimentBefore: {
      positif: 23,
      netral: 18,
      negatif: 59,
    },
    trendingCrisis: false,
    teamActivated: false,
    postsHeld: false,
    summary:
      'Sentimen negatif berada pada angka 59% (mendekati ambang batas 60%) dan belum berstatus topik tren krisis. Data disimpan sebagai laporan rutin harian dengan rekomendasi pemantauan intensif pada esok hari.',
  },
  {
    id: `RPT-${formatReportIdDatePart(twoDaysAgoDate)}`,
    type: 'routine',
    title: `Laporan Pemantauan Rutin Harian — ${formatFullDate(twoDaysAgoDate)}`,
    createdAt: `${formatMediumDate(twoDaysAgoDate)} · 21:00`,
    scenarioLabel: 'Pemantauan Harian',
    totalPosts: 615,
    sentimentBefore: {
      positif: 28,
      netral: 20,
      negatif: 52,
    },
    trendingCrisis: false,
    teamActivated: false,
    postsHeld: false,
    summary:
      'Pemantauan kata kunci "Ria Ricis" dan "Karhutla" mencatat sentimen negatif 52% (di bawah ambang batas krisis 60%). Tidak diperlukan aktivasi tim krisis; data diarsipkan sebagai laporan rutin harian.',
  },
];

export const PR_TEAM_BRIEFING = [
  {
    role: 'Koordinator Krisis Humas',
    responsibility:
      'Menghentikan sementara seluruh jadwal unggahan komersial (Tahan Unggahan) dan menyetujui naskah klarifikasi final.',
  },
  {
    role: 'Juru Bicara & Penyusun Narasi',
    responsibility:
      'Menyusun pernyataan maaf yang tulus, lugas, bebas defensif, serta mengedepankan empati kepada korban karhutla.',
  },
  {
    role: 'Tim Pemantau Sentimen Sosial',
    responsibility:
      'Memantau perubahan sentimen pada Instagram, TikTok, dan X setiap 30 menit pascaklarifikasi.',
  },
  {
    role: 'Koordinator Aksi Bantuan Karhutla',
    responsibility:
      'Memastikan penyaluran bantuan masker N95, air bersih, dan logistik kesehatan tersampaikan transparan bersama relawan resmi.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-01',
    title: 'Peringatan Krisis: Sentimen Negatif 65%',
    message:
      'Ambang batas 60% terlampaui pada kata kunci "Ria Ricis" dan "Karhutla". Segera aktifkan Tim Krisis Humas.',
    timestamp: tsMinutesAgo(8),
    severity: 'urgent',
    read: false,
    targetTab: 'penanganan',
  },
  {
    id: 'notif-02',
    title: 'Lonjakan Percakapan di X & TikTok',
    message:
      'Terjadi kenaikan 142% penyebutan topik Karhutla dalam 3 jam terakhir di X dan TikTok.',
    timestamp: tsMinutesAgo(74),
    severity: 'warning',
    read: false,
    targetTab: 'analisis',
  },
  {
    id: 'notif-03',
    title: 'Pemberitaan Media Daring Terdeteksi',
    message:
      '4 artikel media nasional menyoroti respons publik terhadap konten terkait kabut asap.',
    timestamp: tsMinutesAgo(155),
    severity: 'info',
    read: true,
    targetTab: 'dashboard',
  },
];

export const TRENDING_ISSUES_DATA: TrendingIssueItem[] = [
  {
    id: 'trend-01',
    topic: '#Karhutla & Empati Korban Asap',
    keyword: 'Karhutla',
    mentions: 642,
    growthRate: '+148%',
    dominantSentiment: 'Negatif',
    platforms: ['X', 'TikTok', 'Instagram'],
  },
  {
    id: 'trend-02',
    topic: 'Konten Ria Ricis di Wilayah Terdampak',
    keyword: 'Ria Ricis',
    mentions: 418,
    growthRate: '+112%',
    dominantSentiment: 'Negatif',
    platforms: ['X', 'Instagram'],
  },
  {
    id: 'trend-03',
    topic: 'Desakan Klarifikasi Resmi Manajemen',
    keyword: 'Ria Ricis',
    mentions: 295,
    growthRate: '+86%',
    dominantSentiment: 'Netral',
    platforms: ['Instagram', 'TikTok'],
  },
  {
    id: 'trend-04',
    topic: 'Kebutuhan Masker N95 & Posko Medis',
    keyword: 'Karhutla',
    mentions: 214,
    growthRate: '+64%',
    dominantSentiment: 'Positif',
    platforms: ['Instagram', 'TikTok', 'X'],
  },
];

export const CRISIS_ALERTS_DATA: CrisisAlertItem[] = [
  {
    id: 'alert-01',
    title: 'Sentimen Negatif Melebihi 60% (65%)',
    description:
      'Dominasi kritik empati pada komentar X dan Instagram membutuhkan aktivasi Tim Krisis dan penahanan unggahan terjadwal.',
    urgency: 'Tinggi',
    detectedAt: formatTimeHHMM(minutesAgo(12)),
    source: 'X, Instagram & TikTok',
  },
  {
    id: 'alert-02',
    title: 'Topik Tren Krisis Nasional',
    description:
      'Kombinasi kata kunci "Ria Ricis" dan "Karhutla" masuk jajaran topik paling ramai dibicarakan dalam 3 jam terakhir.',
    urgency: 'Tinggi',
    detectedAt: formatTimeHHMM(minutesAgo(74)),
    source: 'Pemantauan Tren X',
  },
  {
    id: 'alert-03',
    title: 'Sorotan Media Daring Meningkat',
    description:
      'Beberapa portal berita mulai mengutip komentar warganet terkait desakan pernyataan resmi dari pihak manajemen.',
    urgency: 'Sedang',
    detectedAt: formatTimeHHMM(minutesAgo(144)),
    source: 'Media Online Nasional',
  },
];

export const MEDIA_MONITORING_DATA: MediaArticle[] = [
  {
    id: 'med-01',
    outlet: 'Kompas.com',
    headline:
      'Ramai Sorotan Warganet soal Konten Bencana, Pengamat Tekankan Komunikasi Empatik Figur Publik',
    publishedAt: tsMinutesAgo(44),
    tone: 'Kritis',
    reach: '185 rb pembaca',
  },
  {
    id: 'med-02',
    outlet: 'Detik.com',
    headline:
      'Tagar Karhutla Menguat di Lini Masa, Publik Nantikan Klarifikasi Resmi Manajemen Ria Ricis',
    publishedAt: tsMinutesAgo(89),
    tone: 'Netral',
    reach: '240 rb pembaca',
  },
  {
    id: 'med-03',
    outlet: 'Tempo.co',
    headline:
      'Relawan Karhutla Ingatkan Kebutuhan Mendesak Masker N95 dan Bantuan Medis di Sumatera-Kalimantan',
    publishedAt: tsMinutesAgo(169),
    tone: 'Netral',
    reach: '112 rb pembaca',
  },
  {
    id: 'med-04',
    outlet: 'Antara News',
    headline:
      'Sinergi Komunitas dan Figur Publik Dorong Penyaluran Logistik Posko Kesehatan Kabut Asap',
    publishedAt: tsMinutesAgo(249),
    tone: 'Mendukung',
    reach: '94 rb pembaca',
  },
];

export const CRISIS_TIMELINE_DATA: TimelineEvent[] = [
  {
    id: 'tl-01',
    time: formatTimeHHMM(minutesAgo(260)),
    title: 'Deteksi Awal Percakapan Kata Kunci "Karhutla"',
    detail:
      'Sistem mencatat peningkatan komentar kritis terkait kondisi kabut asap dan konten di media sosial.',
    phase: 'Deteksi',
  },
  {
    id: 'tl-02',
    time: formatTimeHHMM(minutesAgo(74)),
    title: 'Lonjakan Tren Lini Masa Nasional',
    detail:
      'Volume penyebutan "Ria Ricis" dan "Karhutla" menembus 1.000+ unggahan lintas X, TikTok, dan Instagram.',
    phase: 'Eskalasi',
  },
  {
    id: 'tl-03',
    time: formatTimeHHMM(minutesAgo(12)),
    title: 'Ambang Batas Sentimen Negatif Terlampaui (65%)',
    detail:
      'Indikator peringatan krisis aktif; sistem mengarahkan aktivasi Tim Krisis Humas dan penahanan postingan.',
    phase: 'Eskalasi',
  },
  {
    id: 'tl-04',
    time: formatTimeHHMM(minutesAgo(0)),
    title: 'Aktivasi Tim Krisis & Penyusunan Klarifikasi Empatik',
    detail:
      'Penahanan konten terjadwal dijalankan bersamaan dengan penyusunan naskah klarifikasi dan tabel aksi bantuan.',
    phase: 'Respons',
  },
  {
    id: 'tl-05',
    time: formatTimeHHMM(hoursFromNow(2)),
    title: 'Evaluasi Efektivitas & Pemulihan Citra',
    detail:
      'Pemantauan sentimen pascaklarifikasi dan penyaluran bantuan untuk menyusun Laporan Pemulihan Citra.',
    phase: 'Pemulihan',
  },
];
