import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { FileIcon } from "@/components/FileIcon";
import { materials } from "@/lib/mock-data";
import { Plus, Search } from "lucide-react";

export const Route = createFileRoute("/library")({
  component: LibraryPage,
  head: () => ({
    meta: [
      { title: "Library — Noeta" },
      { name: "description", content: "Browse all your uploaded study materials." },
    ],
  }),
});

function LibraryPage() {
  return (
    <AppShell>
      <div className="px-4 md:px-8 py-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Library</h1>
            <p className="text-sm text-muted-foreground mt-1">
              All your uploaded study materials in one place.
            </p>
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand text-brand-foreground px-4 py-2.5 text-sm font-medium shadow-soft hover:shadow-glow self-start"
          >
            <Plus className="h-4 w-4" /> Upload
          </Link>
        </div>

        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search library..."
            className="w-full h-10 pl-10 pr-3 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {materials.map((m) => (
            <Link
              key={m.id}
              to="/workspace"
              className="group rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-glow transition-all"
            >
              <div
                className={`mb-4 h-32 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white shadow-soft`}
              >
                <FileIcon type={m.type} className="h-10 w-10" />
              </div>
              <div className="font-semibold truncate group-hover:text-primary transition-colors">
                {m.title}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {m.type.toUpperCase()} · {m.size} · {m.added}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
