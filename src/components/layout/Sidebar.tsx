
import { useState } from "react";
import {
  Compass,
  Home,
  Map,
  CalendarDays,
  Wallet,
  CreditCard,
  Settings,
  Info,
  Eye,
  Mail,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { selectTheme } from "../../features/preferences/preferencesSlice";
import { useAppSelector } from "../../app/hooks";

interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}

const navigation: NavigationGroup[] = [
  {
    title: "Explore",
    items: [
      { label: "Home", path: "/", icon: Home },
      { label: "Destinations", path: "/destinations", icon: Map },
    ],
  },
  {
    title: "My travel",
    items: [
      { label: "My itinerary", path: "/itinerary", icon: CalendarDays },
      { label: "Travel budget", path: "/budget", icon: Wallet },
      { label: "Checkout", path: "/checkout", icon: CreditCard },
    ],
  },
  {
    title: "More",
    items: [
      { label: "Preferences", path: "/preferences", icon: Settings },
      { label: "About", path: "/#about", icon: Info },
      { label: "Our vision", path: "/#vision", icon: Eye },
      { label: "Contact", path: "/#contact", icon: Mail },
    ],
  },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const theme = useAppSelector(selectTheme);

  const isDark = theme === "dark";

  const sidebarBackground = isDark
    ? "bg-[#111111]"
    : "bg-[#302B31]";

  const triggerBackground = isDark
    ? "bg-[#242424] hover:bg-[#B85C46]"
    : "bg-[#302B31] hover:bg-[#B85C46]";

  const sidebarBorder = "border-white/10";

  function closeSidebar(): void {
    setIsOpen(false);
  }

  function handleTriggerClick(): void {
    setIsOpen((current) => !current);
  }

  function isItemActive(path: string): boolean {
    if (path === "/") {
      return location.pathname === "/";
    }

    if (path.startsWith("/#")) {
      return (
        location.pathname === "/" &&
        location.hash === path.substring(1)
      );
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  }

  return (
    <>
      <div
        className="fixed left-0 top-0 z-50 h-full w-[72px]"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <button
          type="button"
          onClick={handleTriggerClick}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="main-sidebar"
          className={`absolute left-4 top-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 ${triggerBackground} text-white shadow-lg transition focus:outline-none focus:ring-2 focus:ring-[#E4A88D]`}
        >
          {isOpen ? <X size={21} /> : <Compass size={22} />}
        </button>

        <aside
          id="main-sidebar"
          className={`absolute left-0 top-0 flex h-full w-[280px] flex-col ${sidebarBackground} text-white shadow-2xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className={`border-b ${sidebarBorder} px-7 pb-7 pt-24`}>
            <div className="flex items-center gap-3">
              <Compass size={27} className="text-[#E4A88D]" />

              <div>
                <h2 className="text-sm font-semibold">
                  Rwanda Explorer
                </h2>

                <p className="mt-1 text-[10px] tracking-[0.18em] text-white/45">
                  PLAN YOUR JOURNEY
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-8 overflow-y-auto px-5 py-8">
            {navigation.map((group) => (
              <div key={group.title}>
                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                  {group.title}
                </p>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = isItemActive(item.path);

                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeSidebar}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-4 px-3 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-[#E4A88D] ${
                          active
                            ? "bg-[#B85C46] text-white"
                            : "text-white/65 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.7} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className={`border-t ${sidebarBorder} px-7 py-6`}>
            <p className="text-xs text-white/45">
              Discover. Plan. Experience Rwanda.
            </p>
          </div>
        </aside>
      </div>

      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}
    </>
  );
}
