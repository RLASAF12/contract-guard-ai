import { Outlet, NavLink } from "react-router-dom";
import { FileSearch, Home, Info, ListChecks } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";

const linkClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
  }`;

export default function Layout() {
  const { user, loading } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <NavLink to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <FileSearch className="h-6 w-6" aria-hidden />
            <span>Contract Guard AI</span>
          </NavLink>
          <nav className="flex flex-wrap items-center gap-1">
            <NavLink to="/" className={linkClass} end>
              <Home className="h-4 w-4" aria-hidden />
              Home
            </NavLink>
            <NavLink to="/analyze" className={linkClass}>
              <FileSearch className="h-4 w-4" aria-hidden />
              Analyze
            </NavLink>
            <NavLink to="/my-analyses" className={linkClass}>
              <ListChecks className="h-4 w-4" aria-hidden />
              My analyses
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              <Info className="h-4 w-4" aria-hidden />
              About
            </NavLink>
          </nav>
          <div className="hidden text-right text-xs text-muted-foreground sm:block">
            {!loading && (
              <>
                {user ? (
                  <span title={user.email}>{user.full_name || user.email}</span>
                ) : (
                  <button
                    type="button"
                    className="underline-offset-4 hover:underline"
                    onClick={() =>
                      base44.auth.redirectToLogin(window.location.href)
                    }
                  >
                    Sign in
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        Contract Guard AI — educational preview; not legal advice.
      </footer>
    </div>
  );
}
