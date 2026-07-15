import RiskBadge from "@/components/contract/RiskBadge";

export default function AnalysisCard({ title, summary, overallRisk }) {
  return (
    <section className="rounded-xl border bg-card p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {overallRisk ? <RiskBadge level={overallRisk} /> : null}
      </div>
      {summary ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {summary}
        </p>
      ) : null}
    </section>
  );
}
