import React, { useEffect, useId, useRef } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedProduct,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="quote-dialog m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90vh] bg-white rounded-lg shadow-2xl border border-slate-200 p-0 text-[#141b21]"
    >
      <div className="flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#141b21] text-white p-6 flex items-center justify-between shrink-0">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#e12411] block mb-1">
              Atendimento Comercial
            </span>
            <h1 id={titleId} className="font-heading text-xl font-bold">
              Solicitar Orçamento
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de orçamento"
            className="p-2 text-slate-300 hover:text-white rounded-md hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {isOpen && (
            <QuoteForm
              headingId={titleId}
              initialContainerType={preselectedProduct}
              autoFocusFirstField
              compact
            />
          )}

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#e12411]" aria-hidden="true" />
              Garantia de Qualidade CBOX Containers
            </span>
            <span>WhatsApp (orçamento): +55 27 99311-1694</span>
          </div>
        </div>
      </div>
    </dialog>
  );
};
