import { Link } from "react-router-dom";
import { ArrowRight, FileSearch, Shield } from "lucide-react";
import Disclaimer from "@/components/contract/Disclaimer";
import { hasAppId } from "@/lib/app-params";

export default function Home() {
  const configured = hasAppId();

  return (
    <div className="space-y-10">
      <section className="space-y-4 text-center sm:text-left">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Understand contracts before you sign
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Contract Guard AI highlights risks, missing protections, and plain‑English
          context — powered by Base44 when your environment is configured.
        </p>
        {!configured ? (
          <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
            Add{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">
              VITE_BASE44_APP_ID
            </code>{" "}
            and optionally{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">
              VITE_BASE44_APP_BASE_URL
            </code>{" "}
            to <code className="rounded bg-muted px-1 py-0.5 text-xs">.env.local</code>{" "}
            to enable full AI analysis. The app still runs in preview mode.
          </p>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/analyze"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Start analysis
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/my-analyses"
            className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2.5 text-sm font-medium shadow-sm"
          >
            View saved analyses
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-6">
          <FileSearch className="h-8 w-8 text-primary" aria-hidden />
          <h2 className="mt-4 font-semibold">Guided review</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Paste contract text or upload a text file. We send a structured request
            to your Base44 app’s AI integration when available.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <Shield className="h-8 w-8 text-primary" aria-hidden />
          <h2 className="mt-4 font-semibold">Risk snapshot</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            See an overall risk level, notable clauses, and common gaps to double‑check
            with your attorney.
          </p>
        </div>
      </section>

      <Disclaimer />
    </div>
  );
}
