import { createContext, useContext, useState, type ReactNode } from "react";

interface DialogContextValue {
  activeDialog: string | null;
  dialogProps: Record<string, unknown>;
  openDialog: (name: string, props?: Record<string, unknown>) => void;
  closeDialog: () => void;
}

const DialogContext = createContext<DialogContextValue | null>(null);

export function DialogProvider({ children }: { children: ReactNode }) {
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [dialogProps, setDialogProps] = useState<Record<string, unknown>>({});

  function openDialog(name: string, props: Record<string, unknown> = {}) {
    setActiveDialog(name);
    setDialogProps(props);
  }

  function closeDialog() {
    setActiveDialog(null);
    setDialogProps({});
  }

  return (
    <DialogContext.Provider value={{ activeDialog, dialogProps, openDialog, closeDialog }}>
      {children}
    </DialogContext.Provider>
  );
}

export function useDialog() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("useDialog must be used within DialogProvider");
  return ctx;
}
