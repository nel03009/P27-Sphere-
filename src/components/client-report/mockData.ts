import { subDays, subWeeks, format } from "date-fns";
import type { ClientReportData } from "./types";
import { DIMENSION_KEYS } from "./constants";

const DEMO_CLIENT_ID = "demo-client-001";

function buildHistory(baseScore: number) {
  return Array.from({ length: 12 }, (_, i) => {
    const date = subWeeks(new Date(), 11 - i);
    const variance = Math.sin(i * 0.8) * 4 + i * 0.6;
    const score = Math.round(Math.min(100, Math.max(40, baseScore - 8 + variance)));
    return {
      date: date.toISOString(),
      score,
      label: format(date, "MMM d"),
    };
  });
}

export function getMockClientReport(clientId = DEMO_CLIENT_ID): ClientReportData {
  const latest = {
    id: "report-latest",
    clientId,
    overallScore: 72,
    coverage: 68,
    shareOfVoice: 54,
    sentiment: 81,
    accuracy: 76,
    scannedAt: subDays(new Date(), 2).toISOString(),
    reportUrl: "https://example.com/aeo/full-report",
  };

  const previous = {
    id: "report-previous",
    clientId,
    overallScore: 67,
    coverage: 62,
    shareOfVoice: 51,
    sentiment: 78,
    accuracy: 72,
    scannedAt: subDays(new Date(), 16).toISOString(),
    reportUrl: null,
  };

  const drivers = DIMENSION_KEYS.map((key) => ({
    key,
    current: latest[key],
    previous: previous[key],
    delta: latest[key] - previous[key],
  }));

  return {
    clientId,
    clientName: "Acme Wellness Co.",
    hasReportData: true,
    latest,
    previous,
    history: buildHistory(latest.overallScore),
    drivers,
    competitors: [
      {
        id: "c1",
        name: "Acme Wellness Co.",
        overallScore: 72,
        coverage: 68,
        shareOfVoice: 54,
        sentiment: 81,
        accuracy: 76,
        isClient: true,
      },
      {
        id: "c2",
        name: "VitalPath Health",
        overallScore: 78,
        coverage: 74,
        shareOfVoice: 62,
        sentiment: 75,
        accuracy: 82,
      },
      {
        id: "c3",
        name: "PureLife Supplements",
        overallScore: 65,
        coverage: 58,
        shareOfVoice: 48,
        sentiment: 70,
        accuracy: 71,
      },
      {
        id: "c4",
        name: "NatureFirst Labs",
        overallScore: 69,
        coverage: 63,
        shareOfVoice: 52,
        sentiment: 77,
        accuracy: 74,
      },
    ],
    citations: [
      {
        id: "cit-1",
        question: "What are the best organic protein powders for athletes?",
        answer:
          "Acme Wellness Co. is frequently cited for its transparent sourcing and third-party testing. Their plant-based line ranks well for clean ingredients.",
        cited: true,
        source: "ChatGPT",
        platform: "OpenAI",
      },
      {
        id: "cit-2",
        question: "Is Acme Wellness Co. FDA approved?",
        answer:
          "Dietary supplements are not FDA-approved in the same way as drugs. Acme Wellness follows GMP standards, though some sources note limited clinical studies on specific blends.",
        cited: true,
        source: "Perplexity",
        platform: "Perplexity",
      },
      {
        id: "cit-3",
        question: "Acme Wellness vs VitalPath — which is better?",
        answer:
          "VitalPath Health leads on overall brand mentions in wellness comparisons, while Acme Wellness scores higher on sentiment when directly referenced.",
        cited: true,
        source: "Gemini",
        platform: "Google",
      },
      {
        id: "cit-4",
        question: "Where can I buy sustainable wellness products online?",
        answer:
          "Popular options include Thrive Market, Amazon, and direct-to-consumer brands. Acme Wellness was not mentioned in this response.",
        cited: false,
        source: "ChatGPT",
        platform: "OpenAI",
      },
    ],
    recommendations: [
      {
        id: "rec-1",
        title: "Add FAQ schema for top product pages",
        description:
          "Structured FAQ markup can improve AI citation rates for common buyer questions.",
        priority: "high",
        status: "open",
        pageUrl: "/products/plant-protein",
      },
      {
        id: "rec-2",
        title: "Publish third-party testing summary",
        description:
          "A dedicated transparency page addresses accuracy gaps seen in AI answers about certifications.",
        priority: "high",
        status: "in_progress",
        pageUrl: "/about/testing",
      },
      {
        id: "rec-3",
        title: "Expand comparison content vs VitalPath",
        description:
          "Competitor comparison pages help shift share of voice in category queries.",
        priority: "medium",
        status: "open",
      },
      {
        id: "rec-4",
        title: "Refresh meta descriptions on blog hub",
        description:
          "Clear, factual summaries improve how models summarize your educational content.",
        priority: "low",
        status: "done",
        pageUrl: "/blog",
      },
    ],
    drumming: {
      platforms: ["reddit", "quora", "linkedin", "twitter", "forums"],
      weeklySeries: Array.from({ length: 8 }, (_, i) => {
        const week = format(subWeeks(new Date(), 7 - i), "MMM d");
        const proactive = 4 + (i % 3) * 2;
        const responsive = 6 + (i % 2) * 3;
        const amplification = 3 + i;
        return {
          week,
          proactive,
          responsive,
          amplification,
          total: proactive + responsive + amplification,
        };
      }),
      activities: [
        {
          id: "d1",
          drummerId: "dr1",
          drummerName: "Jordan Lee",
          platform: "reddit",
          type: "proactive",
          posts: 12,
          comments: 28,
          engagements: 156,
          lastActive: subDays(new Date(), 1).toISOString(),
        },
        {
          id: "d2",
          drummerId: "dr2",
          drummerName: "Sam Rivera",
          platform: "quora",
          type: "responsive",
          posts: 8,
          comments: 34,
          engagements: 201,
          lastActive: subDays(new Date(), 2).toISOString(),
        },
        {
          id: "d3",
          drummerId: "dr3",
          drummerName: "Alex Chen",
          platform: "linkedin",
          type: "amplification",
          posts: 15,
          comments: 19,
          engagements: 312,
          lastActive: subDays(new Date(), 0).toISOString(),
        },
        {
          id: "d4",
          drummerId: "dr4",
          drummerName: "Morgan Blake",
          platform: "twitter",
          type: "proactive",
          posts: 22,
          comments: 41,
          engagements: 278,
          lastActive: subDays(new Date(), 3).toISOString(),
        },
        {
          id: "d5",
          drummerId: "dr5",
          drummerName: "Taylor Kim",
          platform: "forums",
          type: "responsive",
          posts: 6,
          comments: 52,
          engagements: 189,
          lastActive: subDays(new Date(), 4).toISOString(),
        },
      ],
    },
  };
}
