import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  Package,
  CalendarDays,
  Plane,
  PlaneTakeoff,
  Ship,
  Route,
  Building2,
  Car,
  Ticket,
  ShieldCheck,
  BookOpen,
  ExternalLink,
  Bell,
  Wallet,
  ChevronDown,
  ChevronRight,
  FilePlus2,
  LifeBuoy,
  Globe,
  LogOut,
} from "lucide-react";
import Badge from "../shared/Badge.jsx";

const PROFILE_MENU_ITEMS = [
  { label: "Open a new page", icon: FilePlus2, badge: "NEW" },
  { label: "Future travel credit", icon: Wallet },
  { label: "Support", icon: LifeBuoy },
  { label: "Language", icon: Globe, trailing: ChevronRight },
  { label: "Log out", icon: LogOut },
];

const PRIMARY_NAV = [
  { label: "Packages+", icon: Package, active: true },
  { label: "Annual Calendar", icon: CalendarDays },
  { label: "Flights", icon: Plane },
  { label: "Flights + Hotel", icon: PlaneTakeoff },
  { label: "Cruises", icon: Ship },
  { label: "Circuits", icon: Route },
  { label: "Hotels", icon: Building2 },
  { label: "Cars", icon: Car },
  { label: "Activities", icon: Ticket },
  { label: "Insurance", icon: ShieldCheck },
  { label: "Travel Guide", icon: BookOpen },
  { label: "Monarc.ca", icon: ExternalLink },
];

const SUPPLIER_ACCESS = ["Webfares", "Tour Operators", "Consolidators", "Circuits", "Hotels", "Cruises", "Activities"];

export default function AppSidebar() {
  const [supplierOpen, setSupplierOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) setProfileMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-neutral-900 text-neutral-200">
      <div className="flex h-14 items-center gap-2 border-b border-neutral-800 px-4 font-bold tracking-wide text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-neutral-50 text-neutral-900">
          B
        </span>
        Brand Logo
      </div>

      <div className="border-b border-neutral-800 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Travel agency name</p>
        <div ref={profileMenuRef} className="relative mt-3">
          <button
            type="button"
            onClick={() => setProfileMenuOpen((v) => !v)}
            className="flex w-full items-center gap-3 rounded-sm py-1 text-left hover:bg-neutral-800"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-700 text-sm font-semibold text-neutral-100">
              AT
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-white">Agent Username</span>
            </span>
            <ChevronDown size={14} strokeWidth={1.75} className="shrink-0 text-neutral-400" aria-hidden="true" />
          </button>
          <button type="button" className="mt-1 ml-12 text-xs text-brand-300 hover:text-brand-200">
            Edit profile
          </button>

          {profileMenuOpen ? (
            <div className="absolute left-0 top-full z-50 mt-2 w-60 rounded-lg border border-neutral-200 bg-white py-1.5 shadow-md">
              {PROFILE_MENU_ITEMS.map(({ label, icon: Icon, badge, trailing: Trailing }) => (
                <button
                  key={label}
                  type="button"
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  {label}
                  {badge ? (
                    <Badge tone="success" pill className="ml-auto">
                      {badge}
                    </Badge>
                  ) : null}
                  {Trailing ? (
                    <Trailing size={14} strokeWidth={1.75} className="ml-auto text-neutral-400" aria-hidden="true" />
                  ) : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 text-sm">
        <button
          type="button"
          className="flex w-full items-center gap-2 rounded-sm px-3 py-2 font-medium text-neutral-200 hover:bg-neutral-800"
        >
          <LayoutDashboard size={18} strokeWidth={1.75} aria-hidden="true" />
          Dashboard
        </button>

        <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Search</p>
        <ul className="mt-1">
          {PRIMARY_NAV.map(({ label, icon: Icon, active }) => (
            <li key={label}>
              <button
                type="button"
                className={`flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left font-medium transition-colors duration-150 ${
                  active ? "bg-brand-600 text-white" : "text-neutral-200 hover:bg-neutral-800"
                }`}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 border-t border-neutral-800 pt-3">
          <button
            type="button"
            onClick={() => setSupplierOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-sm px-3 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 hover:text-neutral-300"
          >
            Access by supplier
            {supplierOpen ? (
              <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
            ) : (
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
          {supplierOpen ? (
            <ul className="mt-1">
              {SUPPLIER_ACCESS.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    className="flex w-full items-center rounded-sm px-6 py-1.5 text-left text-neutral-300 hover:bg-neutral-800"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="mt-4 border-t border-neutral-800 pt-3">
          <button type="button" className="flex w-full items-center gap-2 rounded-sm px-3 py-2 font-medium text-neutral-200 hover:bg-neutral-800">
            <Bell size={18} strokeWidth={1.75} aria-hidden="true" />
            Alerts / Submissions
          </button>
          <button type="button" className="flex w-full items-center gap-2 rounded-sm px-3 py-2 font-medium text-neutral-200 hover:bg-neutral-800">
            <Wallet size={18} strokeWidth={1.75} aria-hidden="true" />
            Reservations
          </button>
        </div>
      </nav>

      <div className="border-t border-neutral-800 px-4 py-3 text-xs text-neutral-500">Powered by Voyages Platform</div>
    </aside>
  );
}
