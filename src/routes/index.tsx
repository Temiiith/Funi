import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { FileIcon } from "@/components/FileIcon";
import { materials } from "@/lib/mock-data";
import {
  Upload,
  Sparkles,
  MessageSquare,
  Layers,
  BarChart3,
  Clock,
  TrendingUp,
  Plus,
  ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function StatCard({
  label,
  value,
  trend,
  icon: Icon,
}: {
  label: string;
  value: string;
  trend: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand-soft">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1 text-xs text-success">
        <TrendingUp className="h-3 w-3" /> {trend}
      </div>
    </div>
  );
}

type QuickActionProps = {
  to: "/upload" | "/workspace" | "/chat";
  label: string;
  desc: string;
  icon: React.ElementType;
  gradient: string;
};

function QuickAction({ to, label, desc, icon: Icon, gradient }: QuickActionProps) {
  return (
    <Link
      to={to}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-glow transition-all"
    >
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${gradient}`}
      />
      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand text-brand-foreground shadow-soft mb-4">
          <Icon className="h-5 w-5" />
        </div>
        <div className="font-semibold">{label}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
        <ArrowUpRight className="absolute top-0 right-0 h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </Link>
  );
}

function Dashboard() {
  return (
    <AppShell>
      <div className="px-4 md:px-8 py-8 max-w-7xl mx-auto space-y-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-8 md:p-10 text-brand-foreground shadow-glow">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium mb-4">
              <Sparkles className="h-3 w-3" /> Welcome back, Alex
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Your AI study companion is ready.
            </h1>
            <p className="mt-2 text-brand-foreground/80 max-w-lg">
              Upload anything — PDFs, slides, notes, URLs — and get instant flashcards, quizzes,
              mind maps, and a tutor that knows your material.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-primary px-4 py-2.5 text-sm font-medium shadow-soft hover:scale-[1.02] transition-transform"
              >
                <Upload className="h-4 w-4" /> Upload material
              </Link>
              <Link
                to="/workspace"
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur px-4 py-2.5 text-sm font-medium hover:bg-white/25 transition-colors"
              >
                <Sparkles className="h-4 w-4" /> Open workspace
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Materials" value="24" trend="+3 this week" icon={Layers} />
          <StatCard
            label="Flashcards mastered"
            value="187"
            trend="+42 this week"
            icon={BarChart3}
          />
          <StatCard label="Study streak" value="12 days" trend="Keep it up!" icon={TrendingUp} />
          <StatCard label="Hours saved" value="38h" trend="vs manual notes" icon={Clock} />
        </div>

        {/* Quick actions */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickAction
              to="/upload"
              label="Upload material"
              desc="PDF, DOCX, PPTX, images, URLs"
              icon={Upload}
              gradient="from-blue-500/10 to-indigo-500/10"
            />
            <QuickAction
              to="/workspace"
              label="Generate flashcards"
              desc="From your latest upload"
              icon={Layers}
              gradient="from-purple-500/10 to-pink-500/10"
            />
            <QuickAction
              to="/chat"
              label="Ask the tutor"
              desc="Grounded in your library"
              icon={MessageSquare}
              gradient="from-cyan-500/10 to-blue-500/10"
            />
            <QuickAction
              to="/workspace"
              label="Generate podcast"
              desc="Listen on the go"
              icon={Sparkles}
              gradient="from-pink-500/10 to-rose-500/10"
            />
          </div>
        </div>

        {/* Recent uploads */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent uploads</h2>
            <Link to="/library" className="text-xs text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
            <div className="divide-y divide-border">
              {materials.map((m) => (
                <Link
                  key={m.id}
                  to="/workspace"
                  className="flex items-center gap-4 px-5 py-4 hover:bg-secondary/50 transition-colors group"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${m.color} text-white shadow-soft`}
                  >
                    <FileIcon type={m.type} className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{m.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {m.type.toUpperCase()} · {m.size} {m.pages ? `· ${m.pages} pages` : ""} ·{" "}
                      {m.added}
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-md bg-success/10 text-success font-medium">
                      Ready
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
            <Link
              to="/upload"
              className="flex items-center justify-center gap-2 py-4 text-sm font-medium text-primary hover:bg-secondary/50 transition-colors border-t border-border"
            >
              <Plus className="h-4 w-4" /> Add new material
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
