import type { Service, ServiceCategory } from '@/types';
import { IconClock, IconChevronRight, ServiceIcon } from '@/components/icons';

const CATEGORY_COLORS: Record<ServiceCategory, string> = {
  Todos: 'bg-brand-gray-light text-ink-muted',
  Diagnóstico: 'bg-brand-blue-light text-brand-blue',
  Tamizaje: 'bg-brand-green-light text-brand-green-dark',
  Tratamiento: 'bg-amber-50 text-amber-700',
};

interface ServiceCardProps {
  service: Service;
  compact?: boolean;
  onDetail?: (s: Service) => void;
}

export function ServiceCard({ service, compact = false, onDetail }: ServiceCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-brand-gray-mid hover:border-brand-blue hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden">
      <div className="p-6 flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-brand-blue-light text-brand-blue rounded-xl flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors duration-200">
            <ServiceIcon iconId={service.iconId} />
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[service.category]}`}>
            {service.category}
          </span>
        </div>

        <h3 className="font-display font-bold text-lg text-ink mb-2 leading-snug">{service.name}</h3>
        <p className="text-ink-soft text-sm leading-relaxed mb-4">{service.description}</p>

        {!compact && (
          <div className="flex items-center gap-1.5 text-ink-muted text-xs">
            <IconClock className="w-3.5 h-3.5" />
            <span>{service.duration}</span>
          </div>
        )}
      </div>

      <div className={`px-6 pb-6 flex gap-2 ${compact ? 'flex-col' : 'flex-row'}`}>
        {onDetail && (
          <button
            type="button"
            onClick={() => onDetail(service)}
            className="flex-1 flex items-center justify-center gap-1.5 border border-brand-blue text-brand-blue font-semibold py-2.5 rounded-xl text-sm hover:bg-brand-blue-light transition-colors cursor-pointer"
          >
            Más info
            <IconChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
        <a
          href="/citas"
          className="flex-1 flex items-center justify-center gap-1.5 bg-brand-green hover:bg-brand-green-dark text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
        >
          Agendar
        </a>
      </div>
    </article>
  );
}
