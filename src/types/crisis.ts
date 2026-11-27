export type Platform = 'Instagram' | 'TikTok' | 'X';

export type Sentiment = 'Positif' | 'Netral' | 'Negatif';

export type KeywordTopic = 'Ria Ricis' | 'Karhutla';

export type MonitoringScenario = 'crisis' | 'normal';

export type ThemeMode = 'light' | 'dark';

export type NavTab =
  | 'dashboard'
  | 'analisis'
  | 'penanganan'
  | 'laporan'
  | 'pengaturan';

export type HandlingSubStep =
  | 'aktivasi'
  | 'formula'
  | 'eksekusi'
  | 'evaluasi';

export type EvaluationOutcome = 'pending' | 'decreased' | 'not_decreased';

export type EmpathyActionStatus = 'Terjadwal' | 'Dalam Proses' | 'Terealisasi';

export interface SocialPost {
  id: string;
  author: string;
  platform: Platform;
  keyword: KeywordTopic;
  infoCategory: string;
  content: string;
  sentiment: Sentiment;
  timestamp: string;
  engagement: number;
}

export interface TrendPoint {
  dateLabel: string;
  fullDateLabel?: string;
  positif: number;
  netral: number;
  negatif: number;
}

export interface EmpathyActionRow {
  id: string;
  completed: boolean;
  actionName: string;
  measurableTarget: string;
  pic: string;
  status: EmpathyActionStatus;
}

export interface ClarificationPlan {
  headline: string;
  opening: string;
  body: string;
  closing: string;
  empathyActions: EmpathyActionRow[];
  revisionCount: number;
  revisionNote: string;
}

export interface ExecutionState {
  channels: Platform[];
  pressReleaseIncluded: boolean;
  aidDispatched: boolean;
  executedAt: string | null;
}

export interface CrisisReport {
  id: string;
  type: 'recovery' | 'routine';
  title: string;
  createdAt: string;
  scenarioLabel: string;
  totalPosts: number;
  sentimentBefore: {
    positif: number;
    netral: number;
    negatif: number;
  };
  sentimentAfter?: {
    positif: number;
    netral: number;
    negatif: number;
  };
  trendingCrisis: boolean;
  teamActivated: boolean;
  postsHeld: boolean;
  clarificationHeadline?: string;
  empathyAction?: string;
  channelsUsed?: string[];
  revisionRounds?: number;
  summary: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  severity: 'urgent' | 'warning' | 'info' | 'success';
  read: boolean;
  targetTab?: NavTab;
}

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  variant: 'crisis' | 'info' | 'success';
}

export interface TrendingIssueItem {
  id: string;
  topic: string;
  keyword: KeywordTopic;
  mentions: number;
  growthRate: string;
  dominantSentiment: Sentiment;
  platforms: Platform[];
}

export interface CrisisAlertItem {
  id: string;
  title: string;
  description: string;
  urgency: 'Tinggi' | 'Sedang' | 'Rendah';
  detectedAt: string;
  source: string;
}

export interface MediaArticle {
  id: string;
  outlet: string;
  headline: string;
  publishedAt: string;
  tone: 'Kritis' | 'Netral' | 'Mendukung';
  reach: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  detail: string;
  phase: 'Deteksi' | 'Eskalasi' | 'Respons' | 'Pemulihan';
}
