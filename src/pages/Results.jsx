import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import AnalysisCard from "@/components/contract/AnalysisCard";
import FindingCard from "@/components/contract/FindingCard";
import MissingProtectionCard from "@/components/contract/MissingProtectionCard";
import Disclaimer from "@/components/contract/Disclaimer";
import { getAnalysisById } from "@/lib/contractAnalysis";

export default function Results() {
  const location = useLocation();
  const [params] = useSearchParams();
  const paramId = params.get("id");
  const stateId = location.state?.analysisId;

  const [record, setRecord] = useState(null);

  const id = useMemo(() => stateId || paramId, [stateId, paramId]);

  useEffect(() => {
    if (!id) {
      setRecord(null);
      return;
    }
    setRecord(getAnalysisById(id));
  }, [id]);

  if (!id || !record) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-semibold">No results</h1>
        <p className="text-muted-foreground">
          Run an analysis first, or open a saved item from{" "}
          <Link to="/my-analyses" className="underline">
            My analyses
          </Link>
          .
        </p>
        <Link
          to="/analyze"
          className="inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Go to Analyze
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            {new Date(record.createdAt).toLocaleString()}
          </p>
          <h1 className="text-3xl font-bold tracking-tight">{record.title}</h1>
          {record.usedMock ? (
            <p className="mt-2 text-sm text-amber-800 dark:text-amber-200">
              Preview mode — AI backend unavailable or not configured. Configure
              Base44 env vars for live analysis.
            </p>
          ) : null}
        </div>
        <Link
          to="/analyze"
          className="rounded-md border border-input bg-background px-3 py-2 text-sm font-medium shadow-sm"
        >
          New analysis
        </Link>
      </div>

      <AnalysisCard
        title="Summary"
        summary={record.summary}
        overallRisk={record.overallRisk}
      />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Findings</h2>
        <div className="grid gap-4">
          {(record.findings || []).map((f, i) => (
            <FindingCard key={i} finding={f} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Protections to verify</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {(record.missingProtections || []).map((m, i) => (
            <MissingProtectionCard key={i} item={m} />
          ))}
        </div>
      </section>

      <Disclaimer />
    </div>
  );
}
