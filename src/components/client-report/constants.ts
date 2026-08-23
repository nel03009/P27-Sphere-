export const COLORS = {
  primary: "#3b6fa0",
  accent: "#5cbdb9",
  muted: "#94a3b8",
  positive: "#16a34a",
  negative: "#dc2626",
} as const;

export type DimensionKey =
  | "coverage"
  | "shareOfVoice"
  | "sentiment"
  | "accuracy";

export const DIMENSION_KEYS: DimensionKey[] = [
  "coverage",
  "shareOfVoice",
  "sentiment",
  "accuracy",
];

export const DIMENSION_LABELS: Record<DimensionKey, string> = {
  coverage: "Coverage",
  shareOfVoice: "Share of Voice",
  sentiment: "Sentiment",
  accuracy: "Accuracy",
};

export const DIMENSION_DESCRIPTIONS: Record<DimensionKey, string> = {
  coverage: "How often your brand appears in AI-generated answers",
  shareOfVoice: "Your visibility relative to competitors in AI responses",
  sentiment: "Tone and favorability when your brand is mentioned",
  accuracy: "Correctness of facts and claims about your brand",
};

export const TIME_PRESETS = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
  { value: "all", label: "All time" },
  { value: "custom", label: "Custom" },
] as const;

export type TimePreset = (typeof TIME_PRESETS)[number]["value"];

export const DRUMMING_TYPES = [
  { value: "all", label: "All types" },
  { value: "proactive", label: "Proactive" },
  { value: "responsive", label: "Responsive" },
  { value: "amplification", label: "Amplification" },
] as const;

export type DrummingType = (typeof DRUMMING_TYPES)[number]["value"];

export const DRUMMING_PLATFORMS = [
  { value: "all", label: "All platforms" },
  { value: "reddit", label: "Reddit" },
  { value: "quora", label: "Quora" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "twitter", label: "X / Twitter" },
  { value: "forums", label: "Forums" },
] as const;

export type DrummingPlatform = (typeof DRUMMING_PLATFORMS)[number]["value"];
