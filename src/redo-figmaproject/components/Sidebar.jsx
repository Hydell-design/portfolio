import {
  Plus,
  Search,
  SlidersHorizontal,
  MessageSquare,
  FolderOpen,
  CheckSquare,
  Bot,
  Building2,
} from "lucide-react";

const TOP_NAV = [
  { Icon: Plus, label: "New Chat", accent: true },
  { Icon: Search, label: "Search" },
  { Icon: SlidersHorizontal, label: "Customize" },
];

const BOTTOM_NAV = [
  { Icon: MessageSquare, label: "Chats" },
  { Icon: FolderOpen, label: "Projects" },
  { Icon: CheckSquare, label: "Tasks" },
  { Icon: Bot, label: "Agents" },
  { Icon: Building2, label: "Companies" },
];

const RECENTS = [
  { title: "Neural architecture analysis", desc: "Comparing transformer variants for sequential yadi yadi yada" },
  { title: "Build a React dashboard", desc: "Full analystics dashboard real-time yadi yadi yada" },
  { title: "Explain quantum entanglement", desc: "A simplified explanation for software yadi yadi yada" },
  { title: "Product copy generator", desc: "AI-powered marketing copy for SaaS yadi yadi yada" },
  { title: "Analyze my design aesthetic", desc: "Visual analysis and recommendations yadi yadi yada" },
];

function NavItem({ Icon, label, accent }) {
  return (
    <a
      href="#"
      className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm font-semibold text-text transition-colors duration-150 hover:bg-border max-[700px]:justify-center"
    >
      <Icon size={18} strokeWidth={1.6} className={`shrink-0 ${accent ? "text-upgrade" : "text-text-muted"}`} />
      <span className="max-[700px]:hidden">{label}</span>
    </a>
  );
}

function Divider() {
  return <hr className="my-3 mx-2 border-t border-border" />;
}

export default function Sidebar() {
  return (
    <aside className="flex w-[260px] shrink-0 flex-col border-r border-border bg-surface p-4 max-[700px]:w-[72px] max-[700px]:px-2 max-[700px]:py-3">
      <div className="flex gap-2 px-2 pt-2 pb-8">
        <span className="h-3 w-3 rounded-full bg-traffic-close" />
        <span className="h-3 w-3 rounded-full bg-traffic-minimize" />
        <span className="h-3 w-3 rounded-full bg-traffic-fullscreen" />
      </div>

      <nav className="flex flex-col gap-1">
        {TOP_NAV.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
        <Divider />
        {BOTTOM_NAV.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
        <Divider />
      </nav>

      <div className="mt-4 flex flex-col gap-1 max-[700px]:hidden">
        <p className="mx-3 mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-text-muted">Recents</p>
        {RECENTS.map((recent) => (
          <a
            key={recent.title}
            href="#"
            className="flex min-w-0 flex-col rounded-sm px-3 py-2 transition-colors duration-150 hover:bg-border"
          >
            <span className="min-w-0 truncate text-sm font-semibold text-text">{recent.title}</span>
            <span className="min-w-0 truncate text-xs text-text-muted">{recent.desc}</span>
          </a>
        ))}
      </div>

      <div className="mt-auto flex min-w-0 items-center gap-3 border-t border-border p-3 max-[700px]:justify-center">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-avatar text-xs font-semibold text-white">
          YP
        </div>
        <div className="min-w-0 max-[700px]:hidden">
          <p className="truncate text-sm font-medium text-text">Your Profile Name</p>
          <p className="truncate text-xs text-text-muted">youremailaddress@example.com</p>
        </div>
      </div>
    </aside>
  );
}
