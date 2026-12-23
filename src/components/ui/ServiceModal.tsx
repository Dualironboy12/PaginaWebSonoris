import { useEffect, useRef } from 'react';
import type { Service } from '@/types';
import { IconX, IconClock, IconPhone, ServiceIcon } from '@/components/icons';

interface ServiceModalProps {
  service: Service;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-blue text-white rounded-xl flex items-center justify-center flex-shrink-0">
              <ServiceIcon iconId={service.iconId} />
            </div>
            <div>
              <h2 id="modal-title" className="font-display font-black text-xl text-ink leading-tight">
                {service.name}
              </h2>
              <span className="text-xs font-bold text-brand-blue">{service.category}</span>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="text-ink-muted hover:text-ink p-1.5 rounded-lg hover:bg-brand-gray-light transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        <p className="text-ink-soft leading-relaxed mb-6">{service.detail}</p>

        <div className="flex items-center gap-2 text-ink-muted text-sm bg-brand-gray-light rounded-xl px-4 py-3 mb-6">
          <IconClock className="w-4 h-4 flex-shrink-0" />
          <span>
            <strong className="text-ink">Duración aproximada:</strong> {service.duration}
          </span>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-brand-gray-mid text-ink-soft font-semibold py-3 rounded-xl hover:bg-brand-gray-light transition-colors text-sm cursor-pointer"
          >
            Cerrar
          </button>
          <a
            href="/citas"
            className="flex-1 bg-brand-green hover:bg-brand-green-dark text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <IconPhone className="w-4 h-4" />
            Agendar este estudio
          </a>
        </div>
      </div>
    </div>
  );
}
