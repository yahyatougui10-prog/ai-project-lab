import Link from "next/link";
import {
  ArrowUpRight,
  FolderKanban,
  LayoutDashboard,
  Plus,
  Workflow,
} from "lucide-react";

const SECTIONS = [
  { href: "#overview", label: "Overview", icon: LayoutDashboard, active: true },
  { href: "#workflow", label: "Workflow", icon: Workflow, active: false },
  { href: "#projects", label: "Projects", icon: FolderKanban, active: false },
];

export function DashboardSidebar() {
  return (
    <aside
      className="hidden lg:block"
      aria-label="Dashboard sections"
    >
      <div className="glass-panel sticky top-24 overflow-hidden p-3">
        <span className="blue-hairline absolute inset-x-0 top-0 h-px" aria-hidden />

        <div className="px-2 pb-3 pt-2">
          <p className="section-eyebrow">Workspace</p>
          <p className="mt-1 font-heading text-sm font-semibold text-[#F1F6FF]">
            Project command center
          </p>
        </div>

        <nav aria-label="Sections">
          <ul className="space-y-1">
            {SECTIONS.map((section) => (
              <li key={section.href}>
                <a
                  href={section.href}
                  className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium transition-all ${
                    section.active
                      ? "bg-[#1677FF]/14 text-[#F1F6FF] shadow-[inset_0_0_0_1px_rgba(22,119,255,0.22)]"
                      : "text-[#D0E2F5] hover:bg-white/[0.06] hover:text-[#F1F6FF]"
                  }`}
                  aria-current={section.active ? "page" : undefined}
                >
                  <section.icon
                    className={`size-4 transition-colors ${
                      section.active
                        ? "text-[#00D5FF]"
                        : "text-[#B8D9FF] group-hover:text-[#00D5FF]"
                    }`}
                    aria-hidden
                  />
                  {section.label}
                  {section.active ? (
                    <span
                      className="ms-auto size-1.5 rounded-full bg-[#00CFFF]/70 shadow-[0_0_10px_rgba(0,207,255,0.9)]"
                      aria-hidden
                    />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/create"
          className="mt-4 flex items-center justify-between gap-2 rounded-xl accent-gradient px-3 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_-10px_rgba(22,119,255,0.95)] transition-all hover:brightness-110"
        >
          New project
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>

        <div className="glass relative mt-4 overflow-hidden rounded-xl border border-[#1677FF]/15 p-3">
          <div className="lab-orb pointer-events-none absolute -right-8 -top-8 size-24 rounded-full opacity-60 blur-2xl" aria-hidden />
          <div className="relative flex items-center gap-2 text-xs font-medium text-[#00D5FF]">
            <Plus className="size-3.5" aria-hidden />
            AI brief generator
          </div>
          <p className="relative mt-1 text-xs leading-relaxed text-[#D0E2F5]">
            Five answers become a full project brief and task board.
          </p>
        </div>
      </div>
    </aside>
  );
}
