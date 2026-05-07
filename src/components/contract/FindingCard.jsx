import RiskBadge from "@/components/contract/RiskBadge";

export default function FindingCard({ finding }) {
  if (!finding) return null;
  return (
    <article className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-semibold">{finding.title}</h3>
        <RiskBadge level={finding.severity || "medium"} />
      </div>
      {finding.description ? (
        <p className="mt-2 text-sm text-muted-foreground">{finding.description}</p>
      ) : null}
      {finding.recommendation ? (
        <p className="mt-3 text-sm">
          <span className="font-medium text-foreground">Recommendation: </span>
          {finding.recommendation}
        </p>
      ) : null}
    </article>
  );
}
