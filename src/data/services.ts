import type { Service, ServiceCategory } from '@/types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Diagnóstico',
  'Tamizaje',
  'Tratamiento',
];

export const SERVICES: Service[] = [
  {
    id: 1,
    name: 'Tamiz Auditivo Neonatal',
    category: 'Tamizaje',
    description: 'Detección temprana de problemas auditivos en recién nacidos. Indoloro y rápido.',
    detail:
      'El tamiz auditivo neonatal es una prueba esencial que se realiza en los primeros días de vida. Utilizamos tecnología de emisiones otoacústicas (EOA) y potenciales evocados de estado estable (PEEE) para identificar posibles alteraciones auditivas de forma temprana, lo que permite iniciar una intervención oportuna y favorecer el desarrollo del lenguaje.',
    duration: '20–30 min',
    iconId: 'neonatal',
  },
  {
    id: 2,
    name: 'Tamizaje Auditivo Infantil',
    category: 'Tamizaje',
    description: 'Evaluación auditiva para niños en edad preescolar, escolar y adolescentes.',
    detail:
      'Realizamos tamizaje auditivo adaptado a la edad del niño, desde preescolares hasta adolescentes. Identificamos pérdidas auditivas que pueden afectar el rendimiento escolar, el desarrollo del lenguaje y la integración social. El proceso es lúdico y tranquilizador para los pequeños.',
    duration: '30 min',
    iconId: 'infantil',
  },
  {
    id: 3,
    name: 'Audiometría Tonal',
    category: 'Diagnóstico',
    description: 'Medición precisa del umbral auditivo en diferentes frecuencias sonoras.',
    detail:
      'La audiometría tonal es el estudio base para evaluar la capacidad auditiva. Mediante tonos puros presentados a diferentes frecuencias e intensidades, determinamos con precisión el grado y tipo de pérdida auditiva (conductiva, sensorioneural o mixta). Los resultados se representan en un audiograma que guía el diagnóstico y tratamiento.',
    duration: '45 min',
    iconId: 'tonal',
  },
  {
    id: 4,
    name: 'Logoaudiometría',
    category: 'Diagnóstico',
    description: 'Evaluación de la comprensión del habla para un diagnóstico integral.',
    detail:
      'La logoaudiometría complementa la audiometría tonal evaluando la capacidad de discriminar y comprender el lenguaje hablado. Es especialmente útil para determinar el beneficio esperado con auxiliares auditivos y planificar la rehabilitación. La prueba se realiza con listas de palabras estandarizadas en español.',
    duration: '30 min',
    iconId: 'logoaudiometria',
  },
  {
    id: 5,
    name: 'Impedanciometría',
    category: 'Diagnóstico',
    description: 'Evaluación del oído medio y el reflejo estapedial de forma objetiva.',
    detail:
      'La impedanciometría (timpanometría + reflexometría) evalúa de forma objetiva el funcionamiento del oído medio. Permite detectar otitis media, perforaciones timpánicas, disfunción de la trompa de Eustaquio y alteraciones en la cadena osicular. Es una prueba rápida y sin dolor, especialmente útil en niños.',
    duration: '20 min',
    iconId: 'impedanciometria',
  },
  {
    id: 6,
    name: 'Potenciales Evocados (PEATC)',
    category: 'Diagnóstico',
    description: 'Evaluación neurofisiológica objetiva de la vía auditiva desde el nervio hasta el cerebro.',
    detail:
      'Los Potenciales Evocados Auditivos de Tallo Cerebral (PEATC) son una prueba objetiva que no requiere la participación activa del paciente, ideal para bebés, niños pequeños o personas que no pueden colaborar en pruebas convencionales. Evalúa la integridad de la vía auditiva desde el nervio coclear hasta el tallo cerebral.',
    duration: '60–90 min',
    iconId: 'peatc',
  },
  {
    id: 7,
    name: 'Diagnóstico de Equilibrio',
    category: 'Diagnóstico',
    description: 'Evaluación vestibular completa para tratar mareos, vértigo e inestabilidad.',
    detail:
      'El sistema vestibular es responsable del equilibrio. Mediante pruebas especializadas evaluamos la función vestibular para diagnosticar la causa del vértigo, mareos o inestabilidad al caminar. El diagnóstico preciso permite un tratamiento específico y efectivo, ya sea mediante maniobras de reposicionamiento, medicación o rehabilitación vestibular.',
    duration: '60 min',
    iconId: 'equilibrio',
  },
  {
    id: 8,
    name: 'Adaptación de Auxiliares Auditivos',
    category: 'Tratamiento',
    description: 'Selección, ajuste y seguimiento personalizado de aparatos auditivos de alta calidad.',
    detail:
      'Seleccionamos el auxiliar auditivo más adecuado para cada paciente según su tipo y grado de pérdida, estilo de vida y presupuesto. Realizamos la programación y ajuste fino del dispositivo, asegurándonos de que el paciente obtenga el máximo beneficio. Incluimos seguimiento y ajustes posteriores para garantizar la satisfacción a largo plazo.',
    duration: 'Variable (consulta + adaptación)',
    iconId: 'auxiliares',
  },
  {
    id: 9,
    name: 'Rehabilitación Auditiva',
    category: 'Tratamiento',
    description: 'Programa personalizado para maximizar el aprovechamiento auditivo y la calidad de vida.',
    detail:
      'La rehabilitación auditiva es un proceso integral que va más allá del auxiliar auditivo. Incluye entrenamiento auditivo, estrategias de comunicación, orientación familiar y seguimiento continuo. El objetivo es que el paciente logre la mayor integración posible en sus actividades cotidianas y mejore su calidad de vida.',
    duration: 'Sesiones periódicas',
    iconId: 'rehabilitacion',
  },
];
