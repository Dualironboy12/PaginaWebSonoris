import { useState } from 'react';
import type { Service, ServiceCategory } from '@/types';
import { SERVICES, SERVICE_CATEGORIES } from '@/data/services';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { ServiceModal } from '@/components/ui/ServiceModal';

export function ServicesCatalog() {
  const [category, setCategory] = useState<ServiceCategory>('Todos');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filtered =
    category === 'Todos' ? SERVICES : SERVICES.filter((s) => s.category === category);

  return (
    <>
      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}

      {/* Category filters */}
      <div className="flex flex-wrap gap-3 mb-10" role="tablist" aria-label="Filtrar por categoría">
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors duration-150 cursor-pointer ${
              category === cat
                ? 'bg-brand-blue text-white shadow-sm'
                : 'bg-brand-gray-light text-ink-soft hover:bg-brand-blue-light hover:text-brand-blue'
            }`}
          >
            {cat}
            <span className="ml-2 text-xs opacity-70">
              {cat === 'Todos'
                ? SERVICES.length
                : SERVICES.filter((s) => s.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onDetail={setSelectedService}
          />
        ))}
      </div>
    </>
  );
}
