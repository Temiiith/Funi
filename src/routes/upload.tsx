import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { FileIcon } from "@/components/FileIcon";
import { useState, useCallback } from "react";
import { UploadCloud, Link as LinkIcon, X, CheckCircle2, FileText, Loader2 } from "lucide-react";

export const Route = createFileRoute("/upload")({
  component: UploadPage,
  head: () => ({
    meta: [
      { title: "Upload — Funi" },
      {
        name: "description",
        content: "Drag and drop PDFs, slides, notes, and URLs to start generating study materials.",
      },
    ],
  }),
});

type UploadItem = {
  id: string;
  name: string;
  size: string;
  type: string;
  progress: number;
  status: "uploading" | "done";
};

const seed: UploadItem[] = [
  {
    id: "u1",
    name: "Calculus II — Integrals.pdf",
    size: "4.2 MB",
    type: "pdf",
    progress: 100,
    status: "done",
  },
  {
    id: "u2",
    name: "Bio Lab Notes.jpg",
    size: "2.1 MB",
    type: "image",
    progress: 64,
    status: "uploading",
  },
];

function UploadPage() {
  const [items, setItems] = useState<UploadItem[]>(seed);
  const [drag, setDrag] = useState(false);
  const [url, setUrl] = useState("");

  const onFilesSelected = useCallback((fileList: FileList | null) => {
    if (!fileList?.length) return;

    const files = Array.from(fileList);
    const newItems: UploadItem[] = files.map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: `${(f.size / 1024 / 1024).toFixed(1)} MB`,
      type: f.name.split(".").pop()?.toLowerCase() || "file",
      progress: 0,
      status: "uploading",
    }));

    setItems((prev) => [...newItems, ...prev]);

    newItems.forEach((item) => {
      const interval = setInterval(() => {
        setItems((prev) =>
          prev.map((i) => {
            if (i.id !== item.id) return i;
            const next = Math.min(100, i.progress + Math.random() * 25);

            return {
              ...i,
              progress: next,
              status: next >= 100 ? "done" : "uploading",
            };
          }),
        );
      }, 400);

      setTimeout(() => clearInterval(interval), 4000);
    });
  }, []);

  return (
    <AppShell>
      <div className="px-4 md:px-8 py-8 max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Upload material</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Drop files or paste a link. We'll extract, index, and prepare them for AI generation.
          </p>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            onFilesSelected(e.dataTransfer.files);
          }}
          className={`relative rounded-3xl border-2 border-dashed p-10 md:p-16 text-center transition-all ${
            drag ? "border-primary bg-gradient-brand-soft scale-[1.01]" : "border-border bg-card"
          }`}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-glow mb-4">
            <UploadCloud className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-semibold">Drag and drop your files here</h3>
          <p className="text-sm text-muted-foreground mt-1">
            PDF · DOCX · PPTX · PNG · JPG — up to 50 MB each
          </p>
          <div className="mt-5">
            <label className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand text-brand-foreground px-5 py-2.5 text-sm font-medium shadow-soft hover:shadow-glow cursor-pointer transition-shadow">
              Browse files
              <input
                type="file"
                multiple
                className="hidden"
                onChange={(e) => onFilesSelected(e.target.files)}
              />
            </label>
          </div>
          <div className="mt-8 flex items-center gap-3 max-w-md mx-auto">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or paste a URL</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="mt-4 max-w-md mx-auto flex gap-2">
            <div className="flex-1 flex items-center gap-2 rounded-xl border border-input bg-background px-3">
              <LinkIcon className="h-4 w-4 text-muted-foreground" />
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/article"
                className="flex-1 h-10 bg-transparent text-sm focus:outline-none"
              />
            </div>
            <button className="rounded-xl bg-foreground text-background px-4 text-sm font-medium hover:opacity-90 transition-opacity">
              Add
            </button>
          </div>
        </div>

        {/* Queue */}
        <div className="rounded-2xl border border-border bg-card shadow-soft">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="font-semibold">Upload queue</div>
            <div className="text-xs text-muted-foreground">
              {items.filter((i) => i.status === "done").length} of {items.length} ready
            </div>
          </div>
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div key={item.id} className="px-5 py-4 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <FileIcon type={item.type} className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-medium truncate">{item.name}</div>
                    <div className="text-xs text-muted-foreground shrink-0">{item.size}</div>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-gradient-brand transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {item.status === "done"
                        ? "Indexed and ready"
                        : `Uploading · ${Math.round(item.progress)}%`}
                    </span>
                    {item.status === "done" ? (
                      <span className="inline-flex items-center gap-1 text-success font-medium">
                        <CheckCircle2 className="h-3 w-3" /> Done
                      </span>
                    ) : (
                      <Loader2 className="h-3 w-3 animate-spin text-primary" />
                    )}
                  </div>
                </div>
                <button className="h-8 w-8 rounded-lg hover:bg-secondary flex items-center justify-center text-muted-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="px-5 py-4 border-t border-border flex items-center justify-between">
            <div className="text-xs text-muted-foreground flex items-center gap-2">
              <FileText className="h-3.5 w-3.5" /> Files are processed privately and never used to
              train models.
            </div>
            <Link
              to="/workspace"
              className="rounded-lg bg-gradient-brand text-brand-foreground px-4 py-2 text-sm font-medium shadow-soft hover:shadow-glow transition-shadow"
            >
              Go to workspace →
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
