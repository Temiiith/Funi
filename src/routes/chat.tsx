import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState } from "react";
import { Bot, User, Send, FileText, Sparkles, Plus, MessageSquare } from "lucide-react";
import { materials } from "@/lib/mock-data";

export const Route = createFileRoute("/chat")({
  component: ChatPage,
  head: () => ({
    meta: [
      { title: "AI Chat — Funi" },
      {
        name: "description",
        content: "Chat with an AI tutor that answers only from your uploaded study materials.",
      },
    ],
  }),
});

type Msg = { role: "user" | "assistant"; text: string; sources?: string[] };

const seedMessages: Msg[] = [
  {
    role: "assistant",
    text: "Welcome back! I have access to all 5 of your materials. What would you like to learn today?",
  },
  {
    role: "user",
    text: "Explain backpropagation simply, then give me a real example from my lecture notes.",
  },
  {
    role: "assistant",
    text: "**Backpropagation** is how a neural network learns from its mistakes.\n\n1. The network makes a prediction.\n2. We compute how wrong it was (the **loss**).\n3. We work backward through every layer, calculating how much each weight contributed to the error using the **chain rule**.\n4. We nudge each weight slightly in the direction that reduces error.\n\nIn your Lecture 04 notes (page 18), the example uses a 3-layer network classifying handwritten digits. The error at the output layer is propagated back to update the hidden-layer weights, completing one training step.",
    sources: ["Neural Networks — Lecture 04, p. 18", "Neural Networks — Lecture 04, p. 22"],
  },
];

const suggestions = [
  "Summarize chapter 5 in 3 bullet points",
  "Quiz me on the Cold War timeline",
  "Compare SGD and Adam optimizers",
  "What are the key terms I should memorize?",
];

const conversations = [
  { id: "c1", title: "Backpropagation explained", time: "Now" },
  { id: "c2", title: "Cold War — key dates", time: "2h ago" },
  { id: "c3", title: "Microeconomics elasticity", time: "Yesterday" },
  { id: "c4", title: "Organic chemistry mechanisms", time: "3 days ago" },
];

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>(seedMessages);
  const [input, setInput] = useState("");

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: t },
      {
        role: "assistant",
        text: "Here's a grounded answer based on your library, with citations to the exact pages where I found the information.",
        sources: ["Neural Networks — Lecture 04, p. 22", "Microeconomics Textbook Ch.5, p. 12"],
      },
    ]);
    setInput("");
  };

  return (
    <AppShell>
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] h-[calc(100vh-4rem)]">
        {/* Conversations sidebar */}
        <aside className="hidden lg:flex border-r border-border bg-card/40 flex-col min-h-0">
          <div className="p-4 border-b border-border">
            <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-brand text-brand-foreground px-4 py-2.5 text-sm font-medium shadow-soft hover:shadow-glow">
              <Plus className="h-4 w-4" /> New chat
            </button>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-3 py-2">
              Recent
            </div>
            {conversations.map((c, i) => (
              <button
                key={c.id}
                className={`w-full text-left rounded-lg px-3 py-2.5 hover:bg-secondary transition-colors flex items-start gap-2 ${i === 0 ? "bg-secondary" : ""}`}
              >
                <MessageSquare className="h-3.5 w-3.5 mt-1 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{c.title}</div>
                  <div className="text-xs text-muted-foreground">{c.time}</div>
                </div>
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-border">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Grounded in
            </div>
            <div className="space-y-1">
              {materials.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-2 text-xs text-muted-foreground truncate"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
                  <span className="truncate">{m.title}</span>
                </div>
              ))}
              <div className="text-xs text-primary mt-1">+ {materials.length - 3} more</div>
            </div>
          </div>
        </aside>

        {/* Chat */}
        <section className="flex flex-col min-h-0">
          <div className="px-6 py-4 border-b border-border flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-soft">
              <Bot className="h-4 w-4 text-brand-foreground" />
            </div>
            <div>
              <div className="font-semibold">AI Tutor</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                Answers grounded in your {materials.length} uploaded materials
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin">
            <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 space-y-6">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-secondary" : "bg-gradient-brand text-brand-foreground shadow-soft"}`}
                  >
                    {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-gradient-brand text-brand-foreground shadow-soft" : "bg-card border border-border shadow-soft"}`}
                  >
                    <div
                      className="whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{
                        __html: m.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
                      }}
                    />
                    {m.sources && m.sources.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-border/60">
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                          Sources from your library
                        </div>
                        <div className="space-y-1.5">
                          {m.sources.map((s, si) => (
                            <div
                              key={si}
                              className="flex items-start gap-2 rounded-lg bg-secondary/60 px-2.5 py-1.5 text-xs"
                            >
                              <FileText className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" />
                              <span className="font-medium">{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {messages.length <= 2 && (
                <div className="pt-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-primary" /> Suggested questions
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="text-left rounded-xl border border-border bg-card px-4 py-3 text-sm hover:border-primary/40 hover:shadow-soft transition-all"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-border bg-background/80 backdrop-blur-xl p-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-end gap-2 rounded-2xl border border-input bg-card p-2 shadow-soft focus-within:ring-2 focus-within:ring-ring/30">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Ask anything about your materials..."
                  rows={1}
                  className="flex-1 bg-transparent resize-none text-sm focus:outline-none px-2 py-2 max-h-40"
                />
                <button
                  onClick={() => send()}
                  className="h-9 w-9 rounded-xl bg-gradient-brand text-brand-foreground flex items-center justify-center shadow-soft hover:shadow-glow shrink-0"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 text-[10px] text-muted-foreground text-center">
                Responses are grounded only in your uploaded materials — no outside sources.
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
