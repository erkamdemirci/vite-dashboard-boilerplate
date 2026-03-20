import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
  Search,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { SidebarSection } from "./SidebarSection";
import { SidebarNavItem } from "./SidebarNavItem";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const { t } = useTranslation();

  function openSearch() {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
  }

  return (
    <aside className="w-60 h-full min-h-0 border-r border-border bg-background flex flex-col">
      {/* Header: App name + Search */}
      <div className="flex items-center gap-1 px-3 h-12 shrink-0">
        <span className="flex-1 text-sm font-bold text-foreground truncate pl-1">
          {t("sidebar.appName")}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground shrink-0"
          onClick={openSearch}
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>

      <nav className="flex-1 min-h-0 overflow-y-auto scrollbar-auto-hide flex flex-col gap-4 px-3 py-2">
        {/* Main nav (no section label) */}
        <div className="flex flex-col gap-0.5">
          <SidebarNavItem to="/dashboard" label={t("sidebar.dashboard")} icon={LayoutDashboard} />
          <SidebarNavItem to="/analytics" label={t("sidebar.analytics")} icon={BarChart3} />
        </div>

        {/* Manage section */}
        <SidebarSection label={t("sidebar.manage")}>
          <SidebarNavItem to="/projects" label={t("sidebar.projects")} icon={FolderKanban} />
          <SidebarNavItem to="/tasks" label={t("sidebar.tasks")} icon={CheckSquare} />
          <SidebarNavItem to="/users" label={t("sidebar.users")} icon={Users} />
        </SidebarSection>

        {/* System section */}
        <SidebarSection label={t("sidebar.system")}>
          <SidebarNavItem to="/settings" label={t("sidebar.settings")} icon={Settings} />
        </SidebarSection>
      </nav>
    </aside>
  );
}
