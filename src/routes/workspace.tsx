import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { FileIcon } from "@/components/FileIcon";
import { materials, flashcards, quiz, summary, mindMap, podcastEpisodes } from "@/lib/mock-data";
import { useState } from "react";
import {
  Sparkles,
  Layers,
  HelpCircle,
  GitBranch,
  FileText,
  Headphones,
  Send,
  Plus,
  RotateCcw,
  Edit3,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Search,
  Bot,
  User,
} from "lucide-react";

export const Route = createFileRoute("/workspace")({
  component: Workspace,
  head: () => ({
    meta: [
      { title: "AI Workspace — Noeta" },
      {
        name: "description",
        content:
          "Generate flashcards, quizzes, mind maps, summaries and podcasts from your study materials.",
      },
    ],
  }),
});

const tabs = [
  { id: "flashcards", label: "Flashcards", icon: Layers },
  { id: "quiz", label: "Quiz", icon: HelpCircle },
  { id: "mindmap", label: "Mind Map", icon: GitBranch },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "podcast", label: "Podcast", icon: Headphones },
] as const;

type TabId = (typeof tabs)[number]["id"];

function Workspace() {
  const [activeMat, setActiveMat] = useState(materials[0].id);
  const [tab, setTab] = useState<TabId>("flashcards");

  return (
    <AppShell>
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_360px] xl:grid-cols-[300px_1fr_400px] h-[calc(100vh-4rem)] md:h-[calc(100vh-4rem)]">
        {/* LEFT: Materials */}
        <aside className="border-r border-border bg-card/40 backdrop-blur-sm flex flex-col min-h-0">
          <div className="p-4 border-b border-border">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Materials
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                placeholder="Search..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1">
            {materials.map((m) => {
              const active = m.id === activeMat;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMat(m.id)}
                  className={`w-full text-left flex items-start gap-3 rounded-xl p-3 transition-all ${
                    active ? "bg-gradient-brand-soft ring-1 ring-primary/20" : "hover:bg-secondary"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${m.color} text-white shadow-soft`}
                  >
                    <FileIcon type={m.type} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{m.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {m.type.toUpperCase()} · {m.added}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="p-3 border-t border-border">
            <Link
              to="/upload"
              className="flex items-center justify-center gap-2 w-full h-9 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:bg-secondary transition-colors"
            >
              <Plus className="h-4 w-4" /> Add material
            </Link>
          </div>
        </aside>

        {/* CENTER: Generated content */}
        <section className="flex flex-col min-h-0 min-w-0">
          <div className="px-6 py-4 border-b border-border flex items-center gap-3 overflow-x-auto scrollbar-thin">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-gradient-brand text-brand-foreground shadow-soft"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
            <div className="ml-auto shrink-0">
              <button className="inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-xs font-medium hover:bg-accent transition-colors">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> Regenerate
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
            {tab === "flashcards" && <FlashcardsView />}
            {tab === "quiz" && <QuizView />}
            {tab === "mindmap" && <MindMapView />}
            {tab === "summary" && <SummaryView />}
            {tab === "podcast" && <PodcastView />}
          </div>
        </section>

        {/* RIGHT: Chat */}
        <aside className="hidden lg:flex border-l border-border bg-card/40 backdrop-blur-sm flex-col min-h-0">
          <ChatPanel />
        </aside>
      </div>
    </AppShell>
  );
}

/* ---------- Flashcards ---------- */
function FlashcardsView() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = flashcards[idx];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Flashcards</h2>
          <p className="text-xs text-muted-foreground">
            Card {idx + 1} of {flashcards.length}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary">
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary">
            <RotateCcw className="h-3.5 w-3.5" /> Regenerate
          </button>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5 mb-6">
        {flashcards.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${i === idx ? "bg-gradient-brand" : i < idx ? "bg-primary/40" : "bg-border"}`}
          />
        ))}
      </div>

      <div
        className="perspective h-72 md:h-80 cursor-pointer mb-6"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className={`relative h-full w-full preserve-3d transition-transform duration-500 ${flipped ? "rotate-y-180" : ""}`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-brand text-brand-foreground shadow-glow p-8 flex flex-col">
            <div className="text-xs uppercase tracking-wider opacity-70">Question</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-2xl md:text-3xl font-semibold leading-snug">
                {card.q}
              </div>
            </div>
            <div className="text-xs opacity-70 text-center">Tap to reveal answer</div>
          </div>
          {/* Back */}
          <div className="absolute inset-0 rotate-y-180 backface-hidden rounded-3xl bg-card border border-border shadow-card p-8 flex flex-col">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Answer</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-lg md:text-xl leading-relaxed">{card.a}</div>
            </div>
            <div className="text-xs text-muted-foreground text-center">Tap to see question</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            setIdx((i) => Math.max(0, i - 1));
            setFlipped(false);
          }}
          disabled={idx === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-secondary disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>
        <div className="flex gap-2">
          <button className="rounded-xl border border-destructive/30 text-destructive bg-destructive/5 px-4 py-2 text-sm font-medium hover:bg-destructive/10">
            Hard
          </button>
          <button className="rounded-xl border border-warning/30 text-warning bg-warning/5 px-4 py-2 text-sm font-medium hover:bg-warning/10">
            Good
          </button>
          <button className="rounded-xl border border-success/30 text-success bg-success/5 px-4 py-2 text-sm font-medium hover:bg-success/10">
            Easy
          </button>
        </div>
        <button
          onClick={() => {
            setIdx((i) => Math.min(flashcards.length - 1, i + 1));
            setFlipped(false);
          }}
          disabled={idx === flashcards.length - 1}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand text-brand-foreground px-4 py-2 text-sm font-medium shadow-soft hover:shadow-glow disabled:opacity-40"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Quiz ---------- */
function QuizView() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quiz.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const q = quiz[idx];
  const score = answers.reduce<number>((s, a, i) => s + (a === quiz[i].correct ? 1 : 0), 0);
  const answeredCurrent = answers[idx] != null ? 1 : 0;
  const progress = ((idx + answeredCurrent) / quiz.length) * 100;

  if (showResult) {
    const pct = Math.round((score / quiz.length) * 100);
    return (
      <div className="max-w-2xl mx-auto text-center py-8">
        <div className="mx-auto h-24 w-24 rounded-full bg-gradient-brand flex items-center justify-center text-3xl font-bold text-brand-foreground shadow-glow mb-4">
          {pct}%
        </div>
        <h2 className="text-2xl font-semibold">Quiz complete</h2>
        <p className="text-muted-foreground mt-1">
          You scored {score} of {quiz.length} correct.
        </p>
        <div className="mt-8 space-y-3 text-left">
          {quiz.map((item, i) => {
            const correct = answers[i] === item.correct;
            return (
              <div key={i} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${correct ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}
                  >
                    {correct ? "✓" : "✗"}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.q}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Correct answer:{" "}
                      <span className="text-foreground font-medium">
                        {item.options[item.correct]}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <button
          onClick={() => {
            setIdx(0);
            setAnswers(Array(quiz.length).fill(null));
            setShowResult(false);
          }}
          className="mt-6 rounded-xl bg-gradient-brand text-brand-foreground px-6 py-2.5 text-sm font-medium shadow-soft hover:shadow-glow"
        >
          Retake quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-xl font-semibold">Quiz</h2>
          <p className="text-xs text-muted-foreground">
            Question {idx + 1} of {quiz.length}
          </p>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Score: </span>
          <span className="font-semibold">{score}</span>
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-secondary overflow-hidden mb-8">
        <div
          className="h-full bg-gradient-brand transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="text-lg font-semibold mb-5 leading-snug">{q.q}</div>
        <div className="space-y-2">
          {q.options.map((opt, i) => {
            const selected = answers[idx] === i;
            return (
              <button
                key={i}
                onClick={() => setAnswers((a) => a.map((v, ai) => (ai === idx ? i : v)))}
                className={`w-full text-left flex items-center gap-3 rounded-xl border p-4 transition-all ${
                  selected
                    ? "border-primary bg-gradient-brand-soft ring-2 ring-primary/20"
                    : "border-border hover:border-primary/40 hover:bg-secondary/50"
                }`}
              >
                <div
                  className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-semibold shrink-0 ${selected ? "bg-gradient-brand text-brand-foreground" : "bg-secondary text-muted-foreground"}`}
                >
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-sm">{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-secondary disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>
        {idx < quiz.length - 1 ? (
          <button
            onClick={() => setIdx((i) => i + 1)}
            disabled={answers[idx] == null}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand text-brand-foreground px-4 py-2 text-sm font-medium shadow-soft hover:shadow-glow disabled:opacity-40"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={() => setShowResult(true)}
            disabled={answers[idx] == null}
            className="rounded-xl bg-gradient-brand text-brand-foreground px-6 py-2 text-sm font-medium shadow-soft hover:shadow-glow disabled:opacity-40"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- Mind Map ---------- */
function MindMapView() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Mind Map</h2>
          <p className="text-xs text-muted-foreground">
            Visual concept map generated from your material
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary">
          <RotateCcw className="h-3.5 w-3.5" /> Regenerate
        </button>
      </div>

      <div className="relative rounded-3xl border border-border bg-card bg-mesh p-8 md:p-12 min-h-[500px]">
        {/* Root */}
        <div className="flex justify-center mb-12">
          <div className="rounded-2xl bg-gradient-brand text-brand-foreground px-6 py-4 shadow-glow text-center">
            <div className="text-xs uppercase tracking-wider opacity-80">Topic</div>
            <div className="text-lg font-bold">{mindMap.root}</div>
          </div>
        </div>

        {/* Branches */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mindMap.branches.map((b) => (
            <div key={b.label} className="space-y-3">
              <div
                className={`rounded-xl bg-gradient-to-br ${b.color} text-white px-4 py-3 shadow-soft text-center font-semibold`}
              >
                {b.label}
              </div>
              <div className="flex flex-col items-center">
                <div className="h-6 w-px bg-border" />
              </div>
              <div className="space-y-2">
                {b.children.map((c) => (
                  <div
                    key={c}
                    className="rounded-lg bg-background border border-border px-3 py-2 text-sm text-center hover:border-primary/40 hover:shadow-soft transition-all cursor-pointer"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Summary ---------- */
function SummaryView() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="text-xs text-muted-foreground">
            Concise overview generated from your material
          </p>
        </div>
        <div className="flex gap-2">
          <select className="rounded-lg border border-border bg-card px-2 py-1.5 text-xs">
            <option>Short</option>
            <option>Medium</option>
            <option>Detailed</option>
          </select>
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary">
            <RotateCcw className="h-3.5 w-3.5" /> Regenerate
          </button>
        </div>
      </div>
      <article className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft prose prose-sm max-w-none">
        {summary.split("\n\n").map((p, i) => (
          <p
            key={i}
            className="text-sm md:text-base leading-relaxed text-foreground/90 mb-4 last:mb-0"
            dangerouslySetInnerHTML={{
              __html: p.replace(
                /\*\*(.+?)\*\*/g,
                '<strong class="text-foreground font-semibold">$1</strong>',
              ),
            }}
          />
        ))}
      </article>
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        Generated from "{materials[0].title}" · 42 pages summarized
      </div>
    </div>
  );
}

/* ---------- Podcast ---------- */
function PodcastView() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Podcast</h2>
          <p className="text-xs text-muted-foreground">
            AI-narrated audio version of your material
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary">
          <RotateCcw className="h-3.5 w-3.5" /> Regenerate
        </button>
      </div>

      {/* Now playing */}
      <div className="rounded-3xl bg-gradient-brand p-6 md:p-8 text-brand-foreground shadow-glow">
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 md:h-24 md:w-24 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
            <Headphones className="h-10 w-10" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs uppercase tracking-wider opacity-80">Now playing</div>
            <div className="text-lg md:text-xl font-bold truncate">{podcastEpisodes[0].title}</div>
            <div className="text-xs opacity-80 mt-1">
              {podcastEpisodes[0].host} · {podcastEpisodes[0].duration}
            </div>
          </div>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="h-14 w-14 rounded-full bg-white text-primary flex items-center justify-center shadow-soft hover:scale-105 transition-transform shrink-0"
          >
            {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
          </button>
        </div>
        <div className="mt-5">
          <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full bg-white" style={{ width: playing ? "42%" : "12%" }} />
          </div>
          <div className="mt-2 flex justify-between text-xs opacity-80">
            <span>{playing ? "5:14" : "1:30"}</span>
            <span>{podcastEpisodes[0].duration}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Episodes
        </div>
        {podcastEpisodes.map((ep, i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-soft transition-shadow"
          >
            <button className="h-10 w-10 rounded-full bg-secondary hover:bg-gradient-brand hover:text-brand-foreground flex items-center justify-center transition-colors">
              <Play className="h-4 w-4 ml-0.5" />
            </button>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm truncate">{ep.title}</div>
              <div className="text-xs text-muted-foreground">
                {ep.host} · {ep.duration}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Chat panel ---------- */
function ChatPanel() {
  type ChatMsg = { role: "user" | "assistant"; text: string; sources: string[] };
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant" as const,
      text: "Hi! I've read all your materials. Ask me anything — I'll cite the source.",
      sources: [] as string[],
    },
    {
      role: "user" as const,
      text: "What's the difference between SGD and Adam optimizer?",
      sources: [],
    },
    {
      role: "assistant" as const,
      text: "**SGD** updates weights using a fixed learning rate and the current gradient. **Adam** adapts the learning rate per parameter using running averages of gradients (momentum) and squared gradients (RMSProp), making it faster and more stable on most problems.",
      sources: ["Neural Networks — Lecture 04, p. 18", "Microeconomics Textbook Ch.5, p. 7"],
    },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: input, sources: [] },
      {
        role: "assistant",
        text: "Based on your materials, here's a grounded answer with citations from the relevant pages.",
        sources: ["Neural Networks — Lecture 04, p. 22"],
      },
    ]);
    setInput("");
  };

  return (
    <>
      <div className="px-5 py-4 border-b border-border flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-brand flex items-center justify-center shadow-soft">
          <Bot className="h-4 w-4 text-brand-foreground" />
        </div>
        <div>
          <div className="font-semibold text-sm">AI Tutor</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Grounded in 5 materials
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            <div
              className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-secondary" : "bg-gradient-brand text-brand-foreground"}`}
            >
              {m.role === "user" ? (
                <User className="h-3.5 w-3.5" />
              ) : (
                <Bot className="h-3.5 w-3.5" />
              )}
            </div>
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${m.role === "user" ? "bg-gradient-brand text-brand-foreground" : "bg-card border border-border"}`}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: m.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
                }}
              />
              {m.sources.length > 0 && (
                <div className="mt-2.5 pt-2.5 border-t border-border/60 space-y-1">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Sources
                  </div>
                  {m.sources.map((s, si) => (
                    <div
                      key={si}
                      className="text-xs text-muted-foreground flex items-start gap-1.5"
                    >
                      <FileText className="h-3 w-3 mt-0.5 shrink-0 text-primary" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex items-end gap-2 rounded-2xl border border-input bg-background p-2 focus-within:ring-2 focus-within:ring-ring/30">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Ask a question..."
            rows={1}
            className="flex-1 bg-transparent resize-none text-sm focus:outline-none px-2 py-1.5 max-h-32"
          />
          <button
            onClick={send}
            className="h-8 w-8 rounded-lg bg-gradient-brand text-brand-foreground flex items-center justify-center shadow-soft hover:shadow-glow shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2 text-[10px] text-muted-foreground text-center">
          Answers grounded in your uploaded materials only
        </div>
      </div>
    </>
  );
}
