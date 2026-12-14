import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, ChevronsLeft, Gamepad2, House, LogOut, Monitor, Moon, Search, Sun, TrendingUp, Trophy, User } from "lucide-react";
import { Logo } from "@/components/auth-layout";
import { Avatar } from "@/components/app-ui";
import { currentUser } from "@/lib/mock-data";
import { useTheme, type ThemeChoice } from "@/lib/theme";
import { cn } from "@/lib/utils";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: House },
  { to: "/arena", label: "Arena", icon: Gamepad2 },
  { to: "/progress", label: "Progress", icon: TrendingUp },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => setCollapsed(localStorage.getItem("scorek-sidebar") === "1"), []);
  const toggle = () => { localStorage.setItem("scorek-sidebar", collapsed ? "0" : "1"); setCollapsed(!collapsed); };
  const current = NAV.find((n) => path.startsWith(n.to));
  const pageTitle = current?.label ?? (path.startsWith("/payment") ? "Payment" : path.startsWith("/upgrade") ? "Upgrade to Pro" : "Scorek");

  return (
    <div className="flex min-h-screen w-full bg-surface text-foreground">
      <aside className={cn("sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-card transition-[width] duration-200 md:flex", collapsed ? "w-[76px]" : "w-[76px] lg:w-64")}>
        <div className="flex h-16 items-center px-5">
          <Link to="/dashboard" aria-label="Scorek home">
            <span className={cn(collapsed ? "" : "lg:hidden")}><Logo compact className="text-xl" /></span>
            {!collapsed && <span className="hidden lg:inline"><Logo className="text-xl" /></span>}
          </Link>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {NAV.map(({ to, label, icon: Icon }) => {
            const active = path.startsWith(to);
            return (
              <Link key={to} to={to} title={label}
                className={cn("group relative flex h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-semibold transition-colors duration-150",
                  active ? "bg-brand/10 text-brand dark:bg-brand/20 dark:text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
                {active && <span className="absolute left-0 top-2 h-7 w-1 rounded-r-full bg-brand-gradient" />}
                <Icon className="size-5 shrink-0" />
                <span className={cn("truncate", collapsed ? "sr-only" : "sr-only lg:not-sr-only")}>{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-3">
          <button type="button" onClick={toggle} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-10 w-full items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:flex">
            <ChevronsLeft className={cn("size-5 shrink-0 transition-transform duration-200", collapsed && "rotate-180")} />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-lg">
          <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 sm:px-8">
            <Link to="/dashboard" className="md:hidden" aria-label="Scorek home"><Logo compact className="text-lg" /></Link>
            <h2 className="truncate font-display text-lg font-bold">{pageTitle}</h2>
            <div className="ml-auto flex items-center gap-2">
              <label className="relative hidden lg:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input type="search" placeholder="Search games, players…" className="h-10 w-64 rounded-xl border border-input bg-card pl-9 pr-3 text-sm outline-hidden transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-brand/20" />
              </label>
              <button type="button" aria-label="Notifications" className="relative grid size-10 place-items-center rounded-xl border border-border bg-card transition-colors hover:bg-accent">
                <Bell className="size-4" /><span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-brand ring-2 ring-card" />
              </button>
              <ThemeSwitch />
              <DropdownMenu>
                <DropdownMenuTrigger className="rounded-full outline-hidden focus-visible:ring-3 focus-visible:ring-brand/40" aria-label="Account menu">
                  <Avatar name={currentUser.name} size="sm" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel>{currentUser.name}<div className="text-xs font-normal text-muted-foreground">{currentUser.plan} plan</div></DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link to="/profile"><User className="size-4" />Profile</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/signin"><LogOut className="size-4" />Sign out</Link></DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-border bg-card/95 px-2 py-2 backdrop-blur-lg md:hidden">
        {NAV.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} aria-label={label}
            className={cn("grid h-11 w-14 place-items-center rounded-xl transition-colors", path.startsWith(to) ? "bg-brand/10 text-brand dark:text-brand-2" : "text-muted-foreground")}>
            <Icon className="size-5" />
          </Link>
        ))}
      </nav>
    </div>
  );
}

function ThemeSwitch() {
  const { choice, setTheme } = useTheme();
  const opts: [ThemeChoice, typeof Sun, string][] = [["light", Sun, "Light"], ["dark", Moon, "Dark"], ["system", Monitor, "System"]];
  return (
    <div role="radiogroup" aria-label="Theme" className="flex rounded-xl border border-border bg-card p-1">
      {opts.map(([v, Icon, l]) => (
        <button key={v} type="button" role="radio" aria-checked={choice === v} aria-label={l} title={l} onClick={() => setTheme(v)}
          className={cn("grid size-8 place-items-center rounded-lg transition-colors duration-150", choice === v ? "bg-brand-gradient text-white" : "text-muted-foreground hover:text-foreground")}>
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}
