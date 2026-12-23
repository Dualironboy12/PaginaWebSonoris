import type { ScheduleEntry } from '@/types';

export const SCHEDULE: ScheduleEntry[] = [
  { day: 'Lunes', hours: '9:00 – 14:00 | 16:00 – 19:00' },
  { day: 'Martes', hours: '9:00 – 14:00 | 16:00 – 19:00' },
  { day: 'Miércoles', hours: '9:00 – 14:00 | 16:00 – 19:00' },
  { day: 'Jueves', hours: '9:00 – 14:00 | 16:00 – 19:00' },
  { day: 'Viernes', hours: '9:00 – 14:00 | 16:00 – 19:00' },
  { day: 'Sábado', hours: 'Cerrado', closed: true },
  { day: 'Domingo', hours: 'Cerrado', closed: true },
];
