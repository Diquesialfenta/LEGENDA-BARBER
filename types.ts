/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Barber, Testimonial } from './types';

export const BARBER_SERVICES: Service[] = [
  {
    id: 'corte-clasico',
    name: 'Corte Clásico Imperial',
    category: 'corte',
    price: 45,
    description: 'Un servicio tradicional refinado que nunca pasa de moda. Incluye asesoramiento de visajismo, lavado con champú premium, corte detallado a tijera y máquina, ajuste de patillas y finalizado con pomada mate.',
    duration: '45 min',
    details: [
      'Análisis de la forma del rostro para el mejor ajuste',
      'Lavado capilar relajante con productos orgánicos',
      'Masaje capilar revitalizante post-corte',
      'Peinado esculpido con cera mate de alta fijación'
    ],
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'corte-degradado',
    name: 'Degradado Signature (Fade)',
    category: 'corte',
    price: 55,
    description: 'Nuestra especialidad de la casa. Degradados impecables (Skin Fade, Mid Fade, High Fade, Burst Fade) con transiciones suaves como la seda. Realizado con precisión milimétrica.',
    duration: '50 min',
    details: [
      'Transición perfecta sin líneas marcadas',
      'Afeitado con navaja tradicional y gel calmante en los bordes',
      'Delineado ultra-definido con trimmer de alta precisión',
      'Aplicación de Aftershave premium con aroma a sándalo'
    ],
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'corte-coreano',
    name: 'Texturizado Coreano VIP',
    category: 'corte',
    price: 65,
    description: 'Inspirado en las tendencias más exclusivas de Seúl. Cortes texturizados y ligeros como el "Two Block", "Shadow Cut" o "Leaf Cut" que añaden volumen natural y movimiento espectacular.',
    duration: '60 min',
    details: [
      'Técnicas de entresacado y texturizado asiático avanzado',
      'Ideal para cabellos lacios o densos que buscan ligereza',
      'Styling moderno con polvos de volumen importados',
      'Secado dinámico para marcar la textura'
    ],
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ondulaciones',
    name: 'Ondulación / Perm Texturizada',
    category: 'ondulación',
    price: 110,
    description: 'El servicio ideal para darle vida, volumen y ondas naturales al cabello lacio. Logra el popular look texturizado moderno con rizos definidos o rizos ligeros desenfadados.',
    duration: '90 min',
    details: [
      'Estudio de la porosidad del cabello para protección térmica',
      'Uso de agentes moldeadores nutritivos sin amoníaco',
      'Rizos u ondas con caída natural y apariencia orgánica',
      'Instrucciones de mantenimiento personalizado y rutina diaria'
    ],
    image: 'https://images.unsplash.com/photo-1593702295094-aec22597af65?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tenidos',
    name: 'Teñidos VIP / Bleach & Tone',
    category: 'teñido',
    price: 130,
    description: 'Transformación total de color. Desde platinados polares y grises metálicos hasta colores de fantasía o mechas sutiles. Usamos decolorantes premium que cuidan la integridad de tu fibra capilar.',
    duration: '120 min',
    details: [
      'Decoloración controlada con plex protector de puentes capilares',
      'Matización personalizada para eliminar tonos no deseados',
      'Tratamiento de nutrición profunda sellador de color',
      'Limpieza completa y protector térmico previo de cuero cabelludo'
    ],
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800'
  }
];

export const BARBERS_TEAM: Barber[] = [
  {
    id: 'barber-lucas',
    name: 'Lucas "The Razor" Ruiz',
    role: 'Maestro Barbero & Co-Fundador',
    rating: 4.9,
    experience: '8 años de precisión',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400', // standard high quality profile
    specialty: 'Cortes Clásicos, Barbas Coloniales y Navaja',
    bio: 'Fiel creyente de que una barba bien esculpida es la carta de presentación de todo caballero. Lucas domina las técnicas clásicas italianas de afeitado.',
    skills: [
      { name: 'Corte Clásico', level: 100 },
      { name: 'Ritual de Toalla Caliente', level: 98 },
      { name: 'Tijeras Avanzado', level: 95 }
    ]
  },
  {
    id: 'barber-alessandro',
    name: 'Alessandro "Fade" Vega',
    role: 'Especialista en Degradados Urbanos',
    rating: 5.0,
    experience: '6 años de actitud',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    specialty: 'Skin Fade, Tape Fade y Diseños de Líneas',
    bio: 'Obsesionado con la simetría y las sombras perfectas. Alessandro fusiona la cultura urbana con la alta barbería VIP para crear obras de arte capilar.',
    skills: [
      { name: 'Skin Fade/Sombras', level: 100 },
      { name: 'Hair Tattoo/Diseño', level: 95 },
      { name: 'Color Fantasía / Platino', level: 90 }
    ]
  },
  {
    id: 'barber-ji-tae',
    name: 'Ji-Tae "Yuki" Kang',
    role: 'Estilista de Tendencias Asiáticas',
    rating: 4.9,
    experience: '5 años de vanguardia',
    avatar: 'https://images.unsplash.com/photo-1620122303020-43ec4b6cf7f8?auto=format&fit=crop&q=80&w=400',
    specialty: 'Cortes Coreanos y Ondulaciones Texturizadas',
    bio: 'Formado en Seúl, Yuki trae las técnicas de corte y permanente asiáticas más solicitadas del mundo. Experto en dar volumen espectacular a cabellos lisos.',
    skills: [
      { name: 'Cortes Coreanos/Texturizados', level: 100 },
      { name: 'Ondulaciones capilares', level: 96 },
      { name: 'Color / Decoloración', level: 92 }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Carlos Mendoza',
    rating: 5,
    date: 'Hace 3 días',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    comment: 'La atención es verdaderamente VIP. Alessandro me hizo un degradado impecable, la música, el café de cortesía y el trato fue de otro nivel. Súper recomendado.',
    serviceType: 'Degradados'
  },
  {
    id: 'rev-2',
    name: 'Renato Silva',
    rating: 5,
    date: 'Hace 1 semana',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    comment: 'Primera vez que me hago una ondulación y el resultado superó mis espectativas. Yuki tiene una mano increíble y te explica cómo cuidartelo en casa paso a paso.',
    serviceType: 'Ondulaciones'
  },
  {
    id: 'rev-3',
    name: 'Daniel Alva',
    rating: 5,
    date: 'Hace 2 semanas',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=100',
    comment: 'Insuperable. El corte clásico con toallas calientes de Lucas es un ritual obligatorio. Es un espacio elegante donde te relajas y sales transformado en leyenda.',
    serviceType: 'Cortes Clásicos'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Razor Fade Perfecto',
    category: 'Degradados',
    image: 'https://images.unsplash.com/photo-1605497746444-ac9dbd3d4401?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-2',
    title: 'Textura Coreana Two-Block',
    category: 'Cortes Coreanos',
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-3',
    title: 'Platinado Polar Súper Mate',
    category: 'Teñidos',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-4',
    title: 'Ondulaciones Modernas con Estilo',
    category: 'Ondulaciones',
    image: 'https://images.unsplash.com/photo-1593702295094-aec22597af65?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-5',
    title: 'Corte Clásico Pompadour',
    category: 'Cortes Clásicos',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g-6',
    title: 'Degradado Integrado con Barba',
    category: 'Degradados',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600'
  }
];
