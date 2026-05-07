import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import Disclaimer from "@/components/contract/Disclaimer";
import LoadingAnalysis from "@/components/contract/LoadingAnalysis";
import {
  buildMockAnalysis,
  CONTRACT_ANALYSIS_JSON_SCHEMA,
  saveAnalysis,
} from "@/lib/contractAnalysis";
import { hasAppId } from "@/lib/app-params";

function deriveTitle(text) {
  const line = text.split(/\r?\n/).find((l) => l.trim().length > 0);
  if (!line) return "Contract analysis";
  const t = line.trim().slice(0, 80);
  return t.length < line.trim().length ? `${t}…` : t;
}

export default function Analyze() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);

  async function runAnalysis(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Paste contract text or upload a .txt file first.");
      return;
    }

    setPending(true);
    setError(null);

    let payload = null;
    let usedMock = false;

    if (hasAppId()) {
      try {
        const prompt = `You are an experienced contracts attorney assistant. Review the following contract text. Respond ONLY with JSON matching the schema. Be practical and concise. Flag uncertainty rather than inventing facts.\n\n---\n${trimmed}\n---`;

        const raw = await base44.integrations.Core.InvokeLLM({
          prompt,
          response_json_schema: CONTRACT_ANALYSIS_JSON_SCHEMA,
        });

        payload = typeof raw === "object" && raw !== null ? raw : null;
        if (!payload) {
          throw new Error("Unexpected response from model");
        }
      } catch {
        usedMock = true;
        payload = buildMockAnalysis(trimmed);
      }
    } else {
      usedMock = true;
      payload = buildMockAnalysis(trimmed);
    }

    const id = crypto.randomUUID();
    const record = {
      id,
      createdAt: new Date().toISOString(),
      title: deriveTitle(trimmed),
      usedMock,
      ...payload,
    };
    saveAnalysis(record);

    setPending(false);
    navigate("/results", { state: { analysisId: id } });
  }

  function onFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setText(typeof result === "string" ? result : "");
    };
    reader.readAsText(file);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analyze a contract</h1>
        <p className="mt-2 text-muted-foreground">
          Paste text or upload a plain text file. Analysis is saved in this
          browser for “My analyses”.
        </p>
      </div>

      <form onSubmit={runAnalysis} className="space-y-4">
        <div>
          <label
            htmlFor="contract"
            className="mb-2 block text-sm font-medium"
          >
            Contract text
          </label>
          <textarea
            id="contract"
            value={text}
            onChange={(ev) => setText(ev.target.value)}
            rows={14}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Paste agreement text here…"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="cursor-pointer rounded-md border border-input bg-secondary px-3 py-2 text-sm font-medium shadow-sm">
            Upload .txt
            <input
              type="file"
              accept=".txt,.md,text/plain"
              className="sr-only"
              onChange={onFileChange}
            />
          </label>
          <button
            type="submit"
            disabled={pending}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            Run analysis
          </button>
        </div>

        {error ? (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        ) : null}
      </form>

      {pending ? <LoadingAnalysis /> : null}

      <Disclaimer />
    </div>
  );
}
