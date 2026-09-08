import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ onClose, children, className = "" }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative rounded-lg border border-neutral-200 bg-white p-6 shadow-md ${className}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
        >
          <X size={16} strokeWidth={2} aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}
