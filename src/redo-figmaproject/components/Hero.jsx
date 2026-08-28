import { useState } from "react";
import { Plus, Paperclip, Globe, Mic, ChevronDown, ArrowUp, Code2, FileText, Zap } from "lucide-react";
import QuickstartCard from "./QuickstartCard.jsx";

const TOOLBAR_ICONS = [
  { Icon: Plus, label: "Add" },
  { Icon: Paperclip, label: "Attachment" },
  { Icon: Globe, label: "Language" },
  { Icon: Mic, label: "Microphone" },
];

const QUICKSTART = [
  { Icon: Code2, accent: "accent", title: "Write a script", desc: "Write a TypeScript that fetches data from an API and processes it." },
  { Icon: FileText, accent: "accent", title: "Analyze document", desc: "Analyze this document and provide a comprehensive summary with key insights" },
  { Icon: Zap, accent: "warm", title: "Brainstorm ideas", desc: "Brainstorm 10 innovative product ideas for AI-powered tools in 2025." },
  { Icon: Globe, accent: "warm", title: "Research topic", desc: "Provide a comprehensive research overview on quantum computing and its applications." },
];

export default function Hero() {
  const [hasText, setHasText] = useState(false);

  return (
    <div className="flex w-full max-w-[640px] flex-col items-center gap-6 max-[700px]:gap-4">
      <div className="inline-flex gap-1 self-center rounded-md border border-border bg-surface p-1">
        <button type="button" className="rounded-sm px-4 py-1 text-xs font-semibold text-text-muted transition-colors duration-150 hover:text-text">
          Pro Plan
        </button>
        <button type="button" className="rounded-sm px-4 py-1 text-xs font-semibold text-upgrade transition-colors duration-150 hover:text-upgrade">
          Upgrade
        </button>
      </div>

      <h1 className="text-center text-[clamp(1.75rem,4vw,2.5rem)] font-semibold text-text">Good afternoon, Lukas</h1>

      <div className="w-full rounded-lg bg-bg p-4 shadow-[0_12px_28px_rgba(0,0,0,0.07)]">
        <textarea
          className="w-full resize-none border-none bg-transparent text-base text-text outline-none placeholder:text-text-muted placeholder:opacity-65"
          placeholder="How can I help you today?"
          rows={2}
          onChange={(e) => setHasText(e.target.value.length > 0)}
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {TOOLBAR_ICONS.map(({ Icon, label }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full text-text-muted transition-colors duration-150 hover:bg-surface hover:text-text"
              >
                <Icon size={18} strokeWidth={1.6} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button type="button" className="flex items-center gap-1 text-sm text-text-muted transition-colors duration-150 hover:text-text">
              AxiomUltra 3.1
              <ChevronDown size={14} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              aria-label="Send"
              className={`flex h-8 w-8 items-center justify-center rounded-sm text-white transition-colors duration-150 ${
                hasText ? "bg-upgrade hover:bg-upgrade" : "bg-text-muted hover:bg-text"
              }`}
            >
              <ArrowUp size={16} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-text-muted">Quickstart</p>
        <div className="grid grid-cols-2 gap-3 max-[900px]:grid-cols-1">
          {QUICKSTART.map((item) => (
            <QuickstartCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
