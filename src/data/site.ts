import type { NavItem } from '@/types';

export const SITE = {
  name: 'SONORIS',
  tagline: 'Especialistas en Audición y Equilibrio',
  description:
    'Clínica especializada en diagnóstico auditivo y vestibular, tamiz auditivo neonatal e infantil, adaptación de auxiliares auditivos y rehabilitación en Puebla.',
  specialist: 'Dra. Norma López Trinidad',
  specialistRole: 'Audióloga — Especialista en Audición y Equilibrio',
  phoneDisplay: '222 277 5114',
  phoneHref: 'tel:2222775114',
  email: 'contacto@sonoris.mx',
  emailHref: 'mailto:contacto@sonoris.mx',
  location: 'Puebla, México',
  mapsHref: 'https://maps.google.com/?q=SONORIS+Audiologia+Puebla',
  scheduleSummary: 'Lun–Vie: 9:00–14:00 | 16:00–19:00',
  appointmentNote: 'Atención con previa cita.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto' },
  { label: 'Facturación', href: '/facturacion' },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto' },
  { label: 'Agendar Cita', href: '/citas' },
  { label: 'Facturación', href: '/facturacion' },
];
