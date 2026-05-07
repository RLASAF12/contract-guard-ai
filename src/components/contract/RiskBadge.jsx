import { cn } from "@/lib/utils";

const styles = {
  low: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100",
  medium:
    "bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-100",
  high: "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100",
  info: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100",
};

export default function RiskBadge({ level }) {
  const key = styles[level] ? level : "medium";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        styles[key],
      )}
    >
      {level}
    </span>
  );
}
