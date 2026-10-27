import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Upload,
  Sparkles,
  MessageSquare,
  Settings,
  Library,
  Brain,
  Moon,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/workspace", label: "AI Workspace", icon: Sparkles },
  { to: "/library", label: "Library", icon: Library },
  { to: "/chat", label: "Chat", icon: MessageSquare },
];

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);
  return (
    <button
      onClick={() => setDark((d) => !d)}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-sidebar-border bg-sidebar hover:bg-sidebar-accent transition-colors"
      aria-label="Toggle theme"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <div className="flex min-h-screen bg-background bg-mesh">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
            <Brain className="h-5 w-5 text-brand-foreground" />
          </div>
          <div>
            <div className="font-semibold tracking-tight">Funi</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              AI Study OS
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to !== "/" && location.pathname.startsWith(item.to));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-brand text-brand-foreground shadow-soft"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <div className="rounded-xl bg-gradient-brand-soft p-4">
            <div className="text-xs font-semibold mb-1">Upgrade to Pro</div>
            <div className="text-xs text-muted-foreground mb-3">Unlimited uploads & podcasts</div>
            <button className="w-full rounded-lg bg-gradient-brand text-brand-foreground text-xs font-medium py-2 shadow-soft hover:shadow-glow transition-shadow">
              Upgrade
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/70 backdrop-blur-xl px-4 md:px-8">
          <div className="md:hidden flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand">
              <Brain className="h-4 w-4 text-brand-foreground" />
            </div>
            <span className="font-semibold">Funi</span>
          </div>
          <div className="hidden md:block flex-1 max-w-md">
            <input
              placeholder="Search materials, flashcards, notes..."
              className="w-full h-9 rounded-lg border border-input bg-card px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-border hover:bg-secondary transition-colors text-sm">
              <Settings className="h-4 w-4" />
            </button>
            <div className="h-9 w-9 rounded-full bg-gradient-brand flex items-center justify-center text-xs font-semibold text-brand-foreground">
              AS
            </div>
          </div>
        </header>
        <main className="flex-1 min-w-0">{children}</main>
        {/* Mobile bottom nav */}
        <nav className="md:hidden sticky bottom-0 z-20 border-t border-border bg-background/90 backdrop-blur-xl flex items-center justify-around py-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] ${active ? "text-primary" : "text-muted-foreground"}`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
