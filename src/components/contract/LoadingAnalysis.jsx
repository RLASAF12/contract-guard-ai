import { Loader2 } from "lucide-react";

export default function LoadingAnalysis({ message = "Analyzing contract…" }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-lg border bg-muted/30 py-16"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-10 w-10 animate-spin text-primary" aria-hidden />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
