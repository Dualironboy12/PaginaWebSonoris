export type ServiceCategory = 'Todos' | 'Diagnóstico' | 'Tamizaje' | 'Tratamiento';

export type ServiceIconId =
  | 'neonatal'
  | 'infantil'
  | 'tonal'
  | 'logoaudiometria'
  | 'impedanciometria'
  | 'peatc'
  | 'equilibrio'
  | 'auxiliares'
  | 'rehabilitacion';

export interface Service {
  id: number;
  name: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  description: string;
  detail: string;
  duration: string;
  iconId: ServiceIconId;
}

export interface ScheduleEntry {
  day: string;
  hours: string;
  closed?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
