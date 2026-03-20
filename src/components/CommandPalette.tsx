import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "@/lib/router";
import { useSidebar } from "../context/SidebarContext";
import { usePanel } from "../context/PanelContext";
import { useTheme } from "../context/ThemeContext";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
  Sun,
  Moon,
  PanelLeftClose,
  PanelRightClose,
} from "lucide-react";

export function CommandPalette() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { isMobile, setSidebarOpen, toggleSidebar } = useSidebar();
  const { togglePanelVisible } = usePanel();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(true);
        if (isMobile) setSidebarOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobile, setSidebarOpen]);

  function go(path: string) {
    setOpen(false);
    navigate(path);
  }

  function action(fn: () => void) {
    setOpen(false);
    fn();
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (v && isMobile) setSidebarOpen(false);
      }}
    >
      <CommandInput placeholder={t("commandPalette.searchPlaceholder")} />
      <CommandList>
        <CommandEmpty>{t("common.noResults")}</CommandEmpty>

        <CommandGroup heading={t("commandPalette.navigation")}>
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard className="mr-2 h-4 w-4" />
            {t("sidebar.dashboard")}
          </CommandItem>
          <CommandItem onSelect={() => go("/analytics")}>
            <BarChart3 className="mr-2 h-4 w-4" />
            {t("sidebar.analytics")}
          </CommandItem>
          <CommandItem onSelect={() => go("/projects")}>
            <FolderKanban className="mr-2 h-4 w-4" />
            {t("sidebar.projects")}
          </CommandItem>
          <CommandItem onSelect={() => go("/tasks")}>
            <CheckSquare className="mr-2 h-4 w-4" />
            {t("sidebar.tasks")}
          </CommandItem>
          <CommandItem onSelect={() => go("/users")}>
            <Users className="mr-2 h-4 w-4" />
            {t("sidebar.users")}
          </CommandItem>
          <CommandItem onSelect={() => go("/settings")}>
            <Settings className="mr-2 h-4 w-4" />
            {t("sidebar.settings")}
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t("commandPalette.actions")}>
          <CommandItem onSelect={() => action(toggleTheme)}>
            {theme === "dark" ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            {t("commandPalette.toggleTheme")}
          </CommandItem>
          <CommandItem onSelect={() => action(toggleSidebar)}>
            <PanelLeftClose className="mr-2 h-4 w-4" />
            {t("commandPalette.toggleSidebar")}
          </CommandItem>
          <CommandItem onSelect={() => action(togglePanelVisible)}>
            <PanelRightClose className="mr-2 h-4 w-4" />
            {t("commandPalette.togglePanel")}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
