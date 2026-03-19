/**
 * SHARED CONFIRMATION MODAL
 *
 * Replaces all browser confirm() and alert() dialogs with a
 * styled modal that matches the app design.
 *
 * Usage:
 *   const { confirm, alert, ConfirmModal } = useConfirm();
 *
 *   // In JSX: <ConfirmModal />
 *
 *   // To confirm:
 *   const ok = await confirm("Remove admin?", "This will revoke admin access.");
 *   if (ok) { ... }
 *
 *   // To alert:
 *   await alert("Cannot remove the only admin.");
 */

"use client";

import { useState, useCallback, createContext, useContext, ReactNode } from "react";
import { AlertTriangle, Info, X } from "lucide-react";

interface ModalState {
  open: boolean;
  title: string;
  message: string;
  type: "confirm" | "alert";
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "warning" | "info";
  resolve?: (value: boolean) => void;
}

interface ConfirmContextType {
  confirm: (title: string, message?: string, options?: { confirmLabel?: string; cancelLabel?: string; variant?: "danger" | "warning" | "info" }) => Promise<boolean>;
  alert: (title: string, message?: string) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextType | null>(null);

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error("useConfirm must be used within ConfirmProvider");
  return ctx;
}

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState>({
    open: false,
    title: "",
    message: "",
    type: "confirm",
  });

  const confirm = useCallback(
    (title: string, message = "", options?: { confirmLabel?: string; cancelLabel?: string; variant?: "danger" | "warning" | "info" }) => {
      return new Promise<boolean>((resolve) => {
        setModal({
          open: true,
          title,
          message,
          type: "confirm",
          confirmLabel: options?.confirmLabel || "Confirm",
          cancelLabel: options?.cancelLabel || "Cancel",
          variant: options?.variant || "danger",
          resolve,
        });
      });
    },
    []
  );

  const alert = useCallback((title: string, message = "") => {
    return new Promise<boolean>((resolve) => {
      setModal({
        open: true,
        title,
        message,
        type: "alert",
        variant: "info",
        resolve,
      });
    });
  }, []);

  const handleClose = (result: boolean) => {
    modal.resolve?.(result);
    setModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <ConfirmContext.Provider value={{ confirm, alert }}>
      {children}

      {/* Modal overlay */}
      {modal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => handleClose(false)}
          />

          {/* Modal */}
          <div className="relative bg-[#1a2e1a] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Close button */}
            <button
              onClick={() => handleClose(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Icon */}
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
              modal.variant === "danger"
                ? "bg-red-500/10"
                : modal.variant === "warning"
                ? "bg-[#f59e0b]/10"
                : "bg-[#3b82f6]/10"
            }`}>
              {modal.variant === "info" ? (
                <Info size={24} className="text-[#3b82f6]" />
              ) : (
                <AlertTriangle size={24} className={
                  modal.variant === "danger" ? "text-red-400" : "text-[#f59e0b]"
                } />
              )}
            </div>

            {/* Content */}
            <h3 className="text-lg font-semibold text-white mb-1">{modal.title}</h3>
            {modal.message && (
              <p className="text-sm text-gray-400 mb-6">{modal.message}</p>
            )}

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              {modal.type === "confirm" ? (
                <>
                  <button
                    onClick={() => handleClose(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all cursor-pointer"
                  >
                    {modal.cancelLabel || "Cancel"}
                  </button>
                  <button
                    onClick={() => handleClose(true)}
                    className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-all cursor-pointer ${
                      modal.variant === "danger"
                        ? "bg-red-500 hover:bg-red-600"
                        : modal.variant === "warning"
                        ? "bg-[#f59e0b] hover:bg-[#d97706] text-black"
                        : "bg-[#22c55e] hover:bg-[#16a34a]"
                    }`}
                  >
                    {modal.confirmLabel || "Confirm"}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleClose(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg transition-all cursor-pointer"
                >
                  OK
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}
