/** JSON schema for Base44 InvokeLLM structured output */
export const CONTRACT_ANALYSIS_JSON_SCHEMA = {
  type: "object",
  properties: {
    summary: { type: "string", description: "2-4 sentence executive summary" },
    overallRisk: {
      type: "string",
      enum: ["low", "medium", "high"],
    },
    findings: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          severity: {
            type: "string",
            enum: ["info", "low", "medium", "high"],
          },
          description: { type: "string" },
          recommendation: { type: "string" },
        },
        required: ["title", "severity", "description"],
      },
    },
    missingProtections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          topic: { type: "string" },
          whyItMatters: { type: "string" },
        },
        required: ["topic", "whyItMatters"],
      },
    },
  },
  required: ["summary", "overallRisk", "findings", "missingProtections"],
};

const STORAGE_KEY = "contract-guard-analyses";

export function loadSavedAnalyses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAnalysis(record) {
  const list = loadSavedAnalyses();
  const next = [record, ...list.filter((a) => a.id !== record.id)];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return record;
}

export function getAnalysisById(id) {
  return loadSavedAnalyses().find((a) => a.id === id) || null;
}

/**
 * Local fallback when the API is unavailable — keeps the UI usable.
 * @param {string} contractExcerpt
 */
export function buildMockAnalysis(contractExcerpt) {
  const preview =
    contractExcerpt.slice(0, 200) + (contractExcerpt.length > 200 ? "…" : "");
  return {
    summary:
      "This is an offline preview. Connect a valid Base44 app and run the analysis again to get a real AI review. " +
      (preview
        ? `You provided ${contractExcerpt.length} characters of text.`
        : "No contract text was provided."),
    overallRisk: "medium",
    findings: [
      {
        title: "Preview mode",
        severity: "info",
        description:
          "The Base44 language model could not be reached, or the app is not fully configured. Add VITE_BASE44_APP_ID and VITE_BASE44_APP_BASE_URL in .env.local for full integration.",
        recommendation:
          "Set environment variables from your Base44 project, run npm run dev, and try again.",
      },
      {
        title: "Standard review areas",
        severity: "low",
        description:
          "In a full analysis, we would review liability, termination, IP, confidentiality, payment terms, and governing law.",
        recommendation:
          "Work with qualified counsel for any contract you rely on for business or personal decisions.",
      },
    ],
    missingProtections: [
      {
        topic: "Indemnity and liability caps",
        whyItMatters:
          "These allocate financial risk; their absence or one-sided terms are common problem areas.",
      },
      {
        topic: "Dispute resolution & venue",
        whyItMatters:
          "Specifies where and how conflicts are resolved, which can dramatically affect cost and outcome.",
      },
    ],
  };
}
