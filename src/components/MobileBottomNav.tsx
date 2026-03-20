import { useMemo } from "react";
import { NavLink } from "@/lib/router";
import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  Settings,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "../lib/utils";

interface MobileBottomNavProps {
  visible: boolean;
}

interface MobileNavLinkItem {
  to: string;
  labelKey: string;
  icon: typeof LayoutDashboard;
}

export function MobileBottomNav({ visible }: MobileBottomNavProps) {
  const { t } = useTranslation();

  const items = useMemo<MobileNavLinkItem[]>(
    () => [
      { to: "/dashboard", labelKey: "sidebar.dashboard", icon: LayoutDashboard },
      { to: "/analytics", labelKey: "sidebar.analytics", icon: BarChart3 },
      { to: "/projects", labelKey: "sidebar.projects", icon: FolderKanban },
      { to: "/settings", labelKey: "sidebar.settings", icon: Settings },
    ],
    [],
  );

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85 transition-transform duration-200 ease-out md:hidden pb-[env(safe-area-inset-bottom)]",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      aria-label="Mobile navigation"
    >
      <div className="grid h-16 grid-cols-4 px-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-md text-[10px] font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={cn("h-[18px] w-[18px]", isActive && "stroke-[2.3]")} />
                  <span className="truncate">{t(item.labelKey)}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
