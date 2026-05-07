import { Link } from "react-router-dom";
import { formatDate } from "@/utils/formatDate";
import { loadSavedAnalyses } from "@/lib/contractAnalysis";

export default function MyAnalyses() {
  const list = loadSavedAnalyses();

  if (list.length === 0) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">My analyses</h1>
        <p className="text-muted-foreground">
          No saved analyses yet. Run one from the Analyze page — results are stored
          in this browser only.
        </p>
        <Link
          to="/analyze"
          className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Analyze a contract
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">My analyses</h1>
      <ul className="divide-y rounded-xl border bg-card">
        {list.map((a) => (
          <li key={a.id}>
            <Link
              to={`/results?id=${encodeURIComponent(a.id)}`}
              className="flex flex-col gap-1 px-4 py-4 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="font-medium">{a.title}</span>
              <span className="text-sm text-muted-foreground">
                {formatDate(a.createdAt)}
                {a.usedMock ? " · preview" : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
