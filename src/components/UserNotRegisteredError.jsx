import { base44 } from "@/api/base44Client";

export default function UserNotRegisteredError() {
  return (
    <div
      className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
      role="alert"
    >
      <p className="font-medium">Account required</p>
      <p className="mt-1 text-sm opacity-90">
        Sign in with your Base44 account to use this feature.
      </p>
      <button
        type="button"
        className="mt-3 rounded-md bg-amber-900 px-3 py-1.5 text-sm font-medium text-amber-50 hover:bg-amber-800 dark:bg-amber-700 dark:hover:bg-amber-600"
        onClick={() => base44.auth.redirectToLogin(window.location.href)}
      >
        Sign in
      </button>
    </div>
  );
}
