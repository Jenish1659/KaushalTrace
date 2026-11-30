"use client";

import { useState } from "react";
import { AlertOctagon, Loader2, Trash2, X } from "lucide-react";
import { toast } from "sonner";

const confirmationPhrase = "delete my account";

interface DeleteAccountDialogProps {
  open: boolean;
  onClose: () => void;
}

export function DeleteAccountDialog({ open, onClose }: DeleteAccountDialogProps) {
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteOtherReason, setDeleteOtherReason] = useState("");
  const [deleteConfirmationPhrase, setDeleteConfirmationPhrase] = useState("");
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  const handleDeleteAccount = async () => {
    if (deleteConfirmationPhrase.trim().toLowerCase() !== confirmationPhrase) {
      toast.error('You must type exactly "delete my account" to confirm.');
      return;
    }
    const finalReason = deleteReason === "Other" ? (deleteOtherReason.trim() || "Other reason") : deleteReason;
    if (!finalReason) {
      toast.error("Please select a reason for deleting your account.");
      return;
    }

    setIsDeletingAccount(true);
    toast.loading("Deleting your artisan account and records...", { id: "delete-account" });

    try {
      const res = await fetch("/api/auth/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: finalReason,
          confirmationPhrase: deleteConfirmationPhrase.trim(),
        }),
      });

      const json = await res.json();
      toast.dismiss("delete-account");

      if (!res.ok || !json.success) {
        toast.error(json.error || "Failed to delete account. Please try again.");
        setIsDeletingAccount(false);
        return;
      }

      toast.success("Your account has been deleted permanently.");
      if (typeof window !== "undefined") {
        localStorage.removeItem("kt_user_session");
        sessionStorage.clear();
        setTimeout(() => {
          window.location.href = "/signup";
        }, 800);
      }
    } catch {
      toast.dismiss("delete-account");
      toast.error("Network error while deleting account.");
      setIsDeletingAccount(false);
    }
  };

  const handleClose = () => {
    onClose();
    setDeleteConfirmationPhrase("");
    setDeleteReason("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-rose-200 max-w-lg w-full p-6 shadow-2xl space-y-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
              <AlertOctagon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-rose-950">Delete Artisan Account?</h3>
              <p className="text-xs text-[#103B24]/70">This action is permanent and cannot be undone.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          {/* Reason Selector */}
          <div className="space-y-1.5">
            <label className="block font-bold text-[#103B24]">
              Why are you deleting your account? *
            </label>
            <select
              value={deleteReason}
              onChange={(e) => setDeleteReason(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E8DEC8] bg-[#FAF5ED]/50 text-xs font-medium text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-rose-500"
              required
            >
              <option value="">-- Please select a reason --</option>
              <option value="Not enough work / opportunities">Not enough carpentry work or client opportunities</option>
              <option value="Switching to another platform">Switching to another platform or tool</option>
              <option value="Taking a break from carpentry">Taking a break or leaving carpentry craft</option>
              <option value="Platform difficult to use">Platform or voice assistant was difficult to use</option>
              <option value="Privacy and data removal">Privacy concerns / want to remove personal data</option>
              <option value="Creating a new account">Creating a fresh new account</option>
              <option value="Other">Other reason</option>
            </select>
          </div>

          {deleteReason === "Other" && (
            <div className="space-y-1">
              <label className="block font-bold text-[#103B24]">
                Please specify your reason:
              </label>
              <input
                type="text"
                value={deleteOtherReason}
                onChange={(e) => setDeleteOtherReason(e.target.value)}
                placeholder="Tell us why you are leaving..."
                className="w-full px-3 py-2 rounded-xl border border-[#E8DEC8] text-xs text-[#103B24] focus:outline-hidden focus:ring-1 focus:ring-rose-500"
              />
            </div>
          )}

          {/* Exact Text Verification Safeguard */}
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
            <p className="font-bold text-rose-950 text-xs">
              Confirmation Verification Safeguard:
            </p>
            <p className="text-[11px] text-rose-800 leading-relaxed">
              To confirm permanent deletion, please type <strong className="font-mono text-rose-900 bg-rose-200/60 px-1 py-0.5 rounded">{confirmationPhrase}</strong> below:
            </p>
            <input
              type="text"
              value={deleteConfirmationPhrase}
              onChange={(e) => setDeleteConfirmationPhrase(e.target.value)}
              placeholder={confirmationPhrase}
              className="w-full px-3.5 py-2.5 rounded-xl border border-rose-300 bg-white text-xs font-mono font-bold text-rose-900 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
              autoComplete="off"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            disabled={isDeletingAccount}
            className="px-4 py-2.5 rounded-xl border border-[#E8DEC8] hover:bg-[#FAF5ED] text-xs font-semibold text-[#103B24] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={
              isDeletingAccount ||
              !deleteReason ||
              deleteConfirmationPhrase.trim().toLowerCase() !== confirmationPhrase
            }
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isDeletingAccount ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Deleting Permanently...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4 text-white" />
                <span>Permanently Delete My Account</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
