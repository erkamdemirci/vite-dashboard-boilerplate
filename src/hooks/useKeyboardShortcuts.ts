import { useEffect } from "react";

interface ShortcutHandlers {
  onToggleSidebar?: () => void;
  onTogglePanel?: () => void;
}

export function useKeyboardShortcuts({ onToggleSidebar, onTogglePanel }: ShortcutHandlers) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't fire shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return;
      }

      // Cmd+Shift+S → Toggle Sidebar
      if (e.key === "S" && (e.metaKey || e.ctrlKey) && e.shiftKey) {
        e.preventDefault();
        onToggleSidebar?.();
      }

      // Cmd+Shift+P → Toggle Panel
      if (e.key === "P" && (e.metaKey || e.ctrlKey) && e.shiftKey) {
        e.preventDefault();
        onTogglePanel?.();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onToggleSidebar, onTogglePanel]);
}
