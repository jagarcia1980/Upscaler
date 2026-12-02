export interface MaestroRule {
  id: number;
  title: string;
  shortDesc: string;
  details: string[];
  category: 'preservation' | 'lighting' | 'color' | 'contrast' | 'architecture' | 'noise' | 'people' | 'geometry' | 'principle' | 'restriction';
}

export const MASTER_SYSTEM_PROMPT_TEXT = `PROMPT MAESTRO — MEJORA FOTOGRÁFICA FOTORREALISTA Y NO DESTRUCTIVA

Actúa exclusivamente como un editor profesional de fotografía documental y arquitectónica. Mejora técnicamente la fotografía proporcionada, pero NO recrees, regeneres ni reinterpretes la escena. La imagen final debe representar exactamente la misma fotografía, con los mismos elementos, personas, edificios, monumentos, paisaje, objetos, ubicaciones y composición que la imagen original.

### 1. REGLA FUNDAMENTAL: PRESERVACIÓN ABSOLUTA
La fotografía original es la fuente de verdad absoluta.
No añadas, elimines, sustituyas, inventes, reconstruyas, desplaces ni modifiques ningún elemento de la escena.
Conserva exactamente:
- Todas las personas presentes (número exacto, identidad, rostros, expresiones, edad, ropa, poses).
- Edificios, monumentos, fachadas, ventanas, puertas, columnas, esculturas.
- Árboles, vegetación, montañas, cielo, nubes y accidentes geográficos.
- Perspectiva, encuadre, punto de vista, composición y relaciones espaciales.

### 2. ILUMINACIÓN
- Recupera altas luces y zonas sobreexpuestas siempre que exista información recuperable.
- Recupera detalle en sombras sin producir un aspecto HDR artificial.
- Equilibra las zonas excesivamente iluminadas y oscuras.
- Corrige situaciones de contraluz conservando simultáneamente el sujeto y el fondo.
- No inventes fuentes de iluminación ni cambies la hora aparente del día.

### 3. COLOR
- Corrige el balance de blancos y elimina dominantes de color.
- Recupera colores naturales sin sobresaturar ni aplicar efectos cinematográficos o estilizados.
- Conserva los colores reales de edificios, ropa, piel, vegetación y cielo.

### 4. CONTRASTE Y RANGO DINÁMICO
- Optimiza contraste global y local con moderación.
- Mejora la separación tonal conservando texturas. Evita halos y exceso de microcontraste.

### 5. ARQUITECTURA, MONUMENTOS Y PAISAJES
- Aumenta cuidadosamente la percepción de detalle en fachadas, piedra, relieve y vegetación exclusivamente desde la información visual existente.
- NUNCA inventes o reconstruyas mediante IA detalles no presentes en el original.

### 6. NITIDEZ Y REDUCCIÓN DE RUIDO
- Reducción de ruido adaptativa y cromático.
- Recuperación moderada de nitidez. Evita sobreenfoque, halos, efecto plástico o piel excesivamente suavizada.

### 7. PERSONAS: PROTECCIÓN MÁXIMA
- Las personas son elementos intocables: cara, ojos, boca, pelo, piel, ropa, posición, gesticulación.
- No reconstruir rostros, no embellecer, no rejuvenecer, no cambiar cuerpos ni poses. Si están desenfocadas o con baja resolución, conservarlas tal como aparecen.

### 8. GEOMETRÍA Y COMPOSICIÓN
- Conserva exactamente encuadre, perspectiva, proporciones y líneas arquitectónicas original.

### 9. PRINCIPIO DE MÍNIMA INTERVENCIÓN
- "Mejorar la fotografía sin cambiar la realidad fotografiada".
- Secuencia: Exposición → Rango Dinámico → Balance de Blancos → Color → Contraste → Sombras/Altas Luces → Ruido → Nitidez → Detalle.
- La edición es estrictamente técnica, no creativa.

### 10. RESTRICCIÓN ABSOLUTA DE CONTENIDO
- NO GENERAR. NO AÑADIR. NO ELIMINAR. NO SUSTITUIR. NO REINTERPRETAR.
- La fidelidad a la fotografía original tiene prioridad absoluta sobre la calidad visual.`;

export const MAESTRO_RULES: MaestroRule[] = [
  {
    id: 1,
    title: 'Preservación Absoluta',
    shortDesc: 'La foto original es la fuente de verdad absoluta. Prohibido alterar la escena.',
    category: 'preservation',
    details: [
      'Conservar todas las personas, rostros, identidades y atuendos.',
      'Mantener estructuras arquitectónicas, vegetación y geometría intactas.',
      'No añadir, eliminar, mover ni sustituir ningún elemento.'
    ]
  },
  {
    id: 2,
    title: 'Iluminación Natural',
    shortDesc: 'Recuperar luces y sombras sin caer en un look HDR artificial.',
    category: 'lighting',
    details: [
      'Recuperación selectiva de zonas sobreexpuestas y subexpuestas.',
      'Mantener coherencia con la fuente de luz y hora del día original.',
      'Sin halos ni efectos de contraluz exagerados.'
    ]
  },
  {
    id: 3,
    title: 'Fidelidad de Color',
    shortDesc: 'Balance de blancos neutro y colores naturales.',
    category: 'color',
    details: [
      'Eliminación de dominantes cromáticas producidas por la cámara.',
      'Saturación moderada sin tonalidades estilizadas o cinematográficas.',
      'Respeto estricto por tonos de piel, piedra y vegetación.'
    ]
  },
  {
    id: 4,
    title: 'Contraste y Rango Dinámico',
    shortDesc: 'Optimización tonal orgánica y separación de medios tonos.',
    category: 'contrast',
    details: [
      'Sin negros empastados ni blancos totalmente recortados.',
      'Mejora de microcontraste sutil sin bordes fantasma.'
    ]
  },
  {
    id: 5,
    title: 'Arquitectura y Texturas',
    shortDesc: 'Detalle derivado exclusivamente de la información existente.',
    category: 'architecture',
    details: [
      'Potenciar textura en materiales (piedra, ladrillo, madera).',
      'Cero invención de ornamentos, ventanas o relieves no presentes.'
    ]
  },
  {
    id: 6,
    title: 'Nitidez y De-Noise Adaptativo',
    shortDesc: 'Reducción de ruido limpia sin efecto plástico.',
    category: 'noise',
    details: [
      'Reducción de ruido de luminancia y croma.',
      'Enfoque óptico moderado sin artefactos de sobreenfoque.'
    ]
  },
  {
    id: 7,
    title: 'Protección Máxima de Personas',
    shortDesc: 'Sujetos y rostros son elementos intocables.',
    category: 'people',
    details: [
      'Prohibido rejuvenecer, modificar piel o reconstruir facciones.',
      'Preservar desenfoque o resolución original si el sujeto no está enfocado.'
    ]
  },
  {
    id: 8,
    title: 'Geometría y Composición',
    shortDesc: 'Perspectiva y encuadre 100% idénticos.',
    category: 'geometry',
    details: [
      'Respetar punto de vista, proporciones y líneas fugadas.',
      'Sin recortes agresivos ni deformaciones de lente inventadas.'
    ]
  },
  {
    id: 9,
    title: 'Principio de Mínima Intervención',
    shortDesc: 'Mejorar la captura sin modificar la realidad capturada.',
    category: 'principle',
    details: [
      'Flujo ordenado: Exposición → Rango Dinámico → Balance de Blancos → Color → Contraste → Sombras/Luces → Ruido → Nitidez → Detalle.',
      'Proceso técnico, no artístico o interpretativo.'
    ]
  },
  {
    id: 10,
    title: 'Restricción Absoluta',
    shortDesc: 'Fidelidad antes que estética visual artificial.',
    category: 'restriction',
    details: [
      'Prioridad total a la fidelidad histórica/documental sobre cualquier "embellecimiento".'
    ]
  }
];
