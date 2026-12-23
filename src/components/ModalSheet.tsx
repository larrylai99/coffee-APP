import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  closeLabel: string;
  children: ReactNode;
}

export function ModalSheet({
  open,
  onClose,
  title,
  eyebrow,
  closeLabel,
  children,
}: ModalSheetProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-center justify-center bg-on-surface/40 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-sheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md lg:max-w-lg bg-surface-lowest border-t lg:border border-outline-variant rounded-t-2xl lg:rounded-xl p-6 flex flex-col gap-5 animate-sheet-up max-h-[90vh] overflow-y-auto"
      >
        <div
          aria-hidden="true"
          className="lg:hidden w-10 h-1 rounded-full bg-outline-variant mx-auto -mt-2"
        />
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            {eyebrow && (
              <span className="text-[11px] font-semibold tracking-wider text-secondary">
                {eyebrow}
              </span>
            )}
            <h2
              id="modal-sheet-title"
              className="font-headline text-xl font-medium text-on-surface leading-snug"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 shrink-0"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
