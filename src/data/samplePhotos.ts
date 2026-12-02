import { PhotoItem } from '../types';

export const SAMPLE_PHOTOS: PhotoItem[] = [
  {
    id: 'arch-cathedral',
    title: 'Catedral Histórica y Fachada de Piedra',
    category: 'architectural',
    url: 'https://images.unsplash.com/photo-1548625361-181165e38101?q=80&w=1200&auto=format&fit=crop',
    description: 'Fachada gótica con relieves de piedra detallados, luces altas contrastadas y sombras en los arcos.',
    location: 'Toledo, España',
    cameraInfo: 'Full Frame, 35mm f/5.6, ISO 100'
  },
  {
    id: 'docu-street',
    title: 'Documental Urbano y Retrato en Callejón',
    category: 'documentary',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
    description: 'Fotografía de calle con presencia humana, iluminación lateral compleja y sombras profundas.',
    location: 'Trastevere, Roma',
    cameraInfo: '50mm f/2.8, ISO 400'
  },
  {
    id: 'arch-monument',
    title: 'Monumento Clásico y Esculturas en Contraluz',
    category: 'architectural',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    description: 'Estructura monumental de mármol con luz solar directa y cielo sobreexpuesto a recuperar.',
    location: 'Atenas, Grecia',
    cameraInfo: '24mm f/8.0, ISO 100'
  },
  {
    id: 'docu-portrait',
    title: 'Retrato Documental al Aire Libre',
    category: 'portrait',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    description: 'Retrato espontáneo con expresión natural; requiere protección estricta de facciones y piel.',
    location: 'Oaxaca, México',
    cameraInfo: '85mm f/1.8, ISO 200'
  },
  {
    id: 'landscape-mountains',
    title: 'Paisaje Geográfico y Ruinas en Montaña',
    category: 'landscape',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    description: 'Paisaje montañoso con nubes en altas luces y vegetación con amplio rango dinámico.',
    location: 'Andes, Perú',
    cameraInfo: '16mm f/11, ISO 100'
  }
];
