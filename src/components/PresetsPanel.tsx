import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  Plus,
  Trash2,
  Check,
  RotateCcw,
  Sparkles,
  Download,
  Upload,
  FolderOpen,
  Sliders,
  ShieldCheck,
  Search,
  Star,
} from 'lucide-react';
import { TechnicalParams, TechnicalPreset } from '../types';

export const BUILT_IN_PRESETS: TechnicalPreset[] = [
  {
    id: 'architectural-sharp',
    name: 'Architectural Sharp',
    description: 'Enfoque de relieve en piedra, estructuras y arcos con sombras niveladas.',
    category: 'Arquitectura',
    isBuiltIn: true,
    params: {
      exposure: 5,
      highlights: -35,
      shadows: 45,
      temperature: -5,
      tint: 0,
      saturation: 0,
      clarity: 25,
      sharpening: 35,
      noiseReduction: 30,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'architectural',
    },
  },
  {
    id: 'documental-portrait',
    name: 'Documental Portrait',
    description: 'Protección activa de personas, preservando identidad y tonos piel cálidos.',
    category: 'Retrato',
    isBuiltIn: true,
    params: {
      exposure: 5,
      highlights: -15,
      shadows: 20,
      temperature: 5,
      tint: 0,
      saturation: 0,
      clarity: 0,
      sharpening: 10,
      noiseReduction: 25,
      preserveFaces: true,
      strictFidelity: true,
      mode: 'balanced',
    },
  },
  {
    id: 'low-light-recovery',
    name: 'Low Light Recovery',
    description: 'Elevación de sombras profundas con reducción adaptativa de ruido en baja luz.',
    category: 'Nocturna',
    isBuiltIn: true,
    params: {
      exposure: 15,
      highlights: -40,
      shadows: 65,
      temperature: 0,
      tint: 0,
      saturation: 0,
      clarity: 15,
      sharpening: 20,
      noiseReduction: 40,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'shadow_recovery',
    },
  },
  {
    id: 'urban-heritage',
    name: 'Urban Heritage',
    description: 'Fotografía callejera y documental urbano con equilibrio de contraste real.',
    category: 'Documental',
    isBuiltIn: true,
    params: {
      exposure: 0,
      highlights: -20,
      shadows: 25,
      temperature: 0,
      tint: 0,
      saturation: 5,
      clarity: 10,
      sharpening: 15,
      noiseReduction: 20,
      preserveFaces: true,
      strictFidelity: true,
      mode: 'documentary',
    },
  },
  {
    id: 'golden-hour-arch',
    name: 'Golden Hour Arch',
    description: 'Luz cálida de atardecer en fachadas sin quemar altas luces.',
    category: 'Arquitectura',
    isBuiltIn: true,
    params: {
      exposure: 8,
      highlights: -25,
      shadows: 30,
      temperature: 20,
      tint: 5,
      saturation: 10,
      clarity: 15,
      sharpening: 20,
      noiseReduction: 20,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'architectural',
    },
  },
  {
    id: 'natural-landscape',
    name: 'Paisaje Natural HD',
    description: 'Realce de follaje, cielos definidos y texturas orgánicas con saturación natural.',
    category: 'Paisaje',
    isBuiltIn: true,
    params: {
      exposure: 5,
      highlights: -25,
      shadows: 35,
      temperature: 5,
      tint: 2,
      saturation: 12,
      clarity: 20,
      sharpening: 25,
      noiseReduction: 15,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'balanced',
    },
  },
  {
    id: 'dramatic-bn',
    name: 'B&W Dramático',
    description: 'Monocromo de alto contraste para fotografía artística y textura de piedra antigua.',
    category: 'Artística',
    isBuiltIn: true,
    params: {
      exposure: 0,
      highlights: -35,
      shadows: 50,
      temperature: 0,
      tint: 0,
      saturation: -100,
      clarity: 35,
      sharpening: 40,
      noiseReduction: 25,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'documentary',
    },
  },
  {
    id: 'macro-detail',
    name: 'Macro Texturas',
    description: 'Máximo detalle de micro-superficies, relieves y artesanía con alta definición.',
    category: 'Macro',
    isBuiltIn: true,
    params: {
      exposure: 3,
      highlights: -20,
      shadows: 25,
      temperature: 0,
      tint: 0,
      saturation: 5,
      clarity: 40,
      sharpening: 50,
      noiseReduction: 30,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'architectural',
    },
  },
  {
    id: 'historic-archive',
    name: 'Archivo Histórico',
    description: 'Restauración digital suave para fotografías antiguas de archivo y museos.',
    category: 'Documental',
    isBuiltIn: true,
    params: {
      exposure: 10,
      highlights: -30,
      shadows: 40,
      temperature: 10,
      tint: 0,
      saturation: -15,
      clarity: 10,
      sharpening: 15,
      noiseReduction: 45,
      preserveFaces: true,
      strictFidelity: true,
      mode: 'balanced',
    },
  },
  {
    id: 'cinematic-warm',
    name: 'Cinematic Warm',
    description: 'Tonos cálidos y atmosféricos estilo cine para reportajes visuales.',
    category: 'Cinematográfica',
    isBuiltIn: true,
    params: {
      exposure: 5,
      highlights: -20,
      shadows: 30,
      temperature: 15,
      tint: 8,
      saturation: 8,
      clarity: 15,
      sharpening: 20,
      noiseReduction: 20,
      preserveFaces: true,
      strictFidelity: true,
      mode: 'balanced',
    },
  },
  {
    id: 'interior-architectural',
    name: 'Interior Arquitectónico',
    description: 'Equilibrio de luces de ventana y sombras interiores sin sobreexponer.',
    category: 'Arquitectura',
    isBuiltIn: true,
    params: {
      exposure: 8,
      highlights: -50,
      shadows: 55,
      temperature: -2,
      tint: 0,
      saturation: 0,
      clarity: 20,
      sharpening: 25,
      noiseReduction: 35,
      preserveFaces: false,
      strictFidelity: true,
      mode: 'architectural',
    },
  },
];

const LOCAL_STORAGE_KEY = 'omg_image_enhancer_presets_v1';

interface PresetsPanelProps {
  currentParams: TechnicalParams;
  onApplyPreset: (params: TechnicalParams) => void;
  onSelectPresetName?: (name: string) => void;
}

export const PresetsPanel: React.FC<PresetsPanelProps> = ({
  currentParams,
  onApplyPreset,
  onSelectPresetName,
}) => {
  const [customPresets, setCustomPresets] = useState<TechnicalPreset[]>([]);
  const [newPresetName, setNewPresetName] = useState('');
  const [newPresetCategory, setNewPresetCategory] = useState('Personalizado');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePresetId, setActivePresetId] = useState<string | null>('architectural-sharp');
  const [isCreating, setIsCreating] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load custom presets from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCustomPresets(parsed);
        }
      }
    } catch (err) {
      console.error('Error reading saved presets from localStorage:', err);
    }
  }, []);

  // Save custom presets to localStorage
  const saveToStorage = (updated: TechnicalPreset[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error('Error saving presets to localStorage:', err);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Save new custom preset
  const handleSaveCurrentAsPreset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPresetName.trim()) return;

    const newPreset: TechnicalPreset = {
      id: `custom-${Date.now()}`,
      name: newPresetName.trim(),
      description: `Preset personalizado generado el ${new Date().toLocaleDateString()}`,
      category: newPresetCategory,
      isBuiltIn: false,
      params: { ...currentParams },
    };

    const updated = [newPreset, ...customPresets];
    setCustomPresets(updated);
    saveToStorage(updated);
    setActivePresetId(newPreset.id);
    setNewPresetName('');
    setIsCreating(false);
    if (onSelectPresetName) onSelectPresetName(newPreset.name);
    showToast(`Preset "${newPreset.name}" guardado con éxito.`);
  };

  // Delete custom preset
  const handleDeletePreset = (id: string, name: string) => {
    const updated = customPresets.filter((p) => p.id !== id);
    setCustomPresets(updated);
    saveToStorage(updated);
    if (activePresetId === id) setActivePresetId(null);
    showToast(`Preset "${name}" eliminado.`);
  };

  // Export all custom presets to JSON file
  const handleExportPresets = () => {
    const allPresets = [...BUILT_IN_PRESETS, ...customPresets];
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(allPresets, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `OMG_Presets_Fotograficos.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Archivo JSON de presets exportado.');
  };

  // Import presets from JSON file
  const handleImportPresets = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          const validCustoms: TechnicalPreset[] = imported
            .filter((p) => p && p.params && p.name)
            .map((p, idx) => ({
              id: p.id || `imported-${Date.now()}-${idx}`,
              name: p.name,
              description: p.description || 'Preset importado',
              category: p.category || 'Importado',
              isBuiltIn: false,
              params: p.params,
            }));

          const merged = [...validCustoms, ...customPresets];
          // deduplicate by id
          const unique = merged.filter((p, index, self) => index === self.findIndex((t) => t.id === p.id));
          setCustomPresets(unique);
          saveToStorage(unique);
          showToast(`Se importaron ${validCustoms.length} presets.`);
        }
      } catch (err) {
        showToast('Error al leer el archivo de presets JSON.');
      }
    };
    reader.readAsText(file);
  };

  const allAvailablePresets = [...BUILT_IN_PRESETS, ...customPresets];

  const categories = ['Todos', 'Arquitectura', 'Retrato', 'Nocturna', 'Documental', 'Personalizado'];

  const filteredPresets = allAvailablePresets.filter((preset) => {
    const matchesCategory =
      selectedCategory === 'Todos' || preset.category === selectedCategory;
    const matchesQuery =
      preset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleApply = (preset: TechnicalPreset) => {
    setActivePresetId(preset.id);
    onApplyPreset(preset.params);
    if (onSelectPresetName) onSelectPresetName(preset.name);
    showToast(`Preset "${preset.name}" aplicado.`);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-amber-400" />
          <div>
            <h2 className="font-bold text-sm text-slate-100">Panel de PresetsTécnicos</h2>
            <p className="text-[11px] text-slate-400">
              Guarda y carga perfiles de parámetros de corrección fotográfica
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Nuevo Preset</span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs rounded-xl flex items-center justify-between animate-fade-in">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            {toastMessage}
          </span>
        </div>
      )}

      {/* Form to Save Current Configuration */}
      {isCreating && (
        <form
          onSubmit={handleSaveCurrentAsPreset}
          className="p-3.5 bg-slate-950 border border-amber-500/30 rounded-xl space-y-3 animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Guardar Ajustes Actuales como Profile
            </span>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="text-slate-500 hover:text-slate-300 text-xs"
            >
              Cancelar
            </button>
          </div>

          <div className="space-y-2">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Nombre del Preset</label>
              <input
                type="text"
                placeholder="ej. Architectural Sharp Ultra"
                value={newPresetName}
                onChange={(e) => setNewPresetName(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Categoría</label>
              <select
                value={newPresetCategory}
                onChange={(e) => setNewPresetCategory(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
              >
                <option value="Arquitectura">Arquitectura</option>
                <option value="Retrato">Retrato / Personas</option>
                <option value="Nocturna">Nocturna / Low Light</option>
                <option value="Documental">Documental / Urbano</option>
                <option value="Personalizado">Personalizado</option>
              </select>
            </div>
          </div>

          <div className="p-2 bg-slate-900/60 rounded-lg text-[10px] text-slate-400 font-mono flex items-center justify-between">
            <span>Exp: {currentParams.exposure} | Som: {currentParams.shadows} | Nit: {currentParams.sharpening}%</span>
            <span className="text-amber-400 font-bold">{currentParams.mode}</span>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <Bookmark className="w-3.5 h-3.5 fill-slate-950" />
            <span>Guardar Configuración en Presets</span>
          </button>
        </form>
      )}

      {/* Filter and Search controls */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar preset por nombre o descripción..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Preset List Cards */}
      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
        {filteredPresets.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 bg-slate-950/50 rounded-xl border border-slate-800">
            No se encontraron presets para esta búsqueda.
          </div>
        ) : (
          filteredPresets.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <div
                key={preset.id}
                className={`group relative p-3 rounded-xl border transition-all ${
                  isActive
                    ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/20'
                    : 'bg-slate-950 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 cursor-pointer" onClick={() => handleApply(preset)}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-xs text-slate-100 group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
                        {preset.isBuiltIn ? (
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400/20 shrink-0" />
                        ) : (
                          <Bookmark className="w-3 h-3 text-sky-400 shrink-0" />
                        )}
                        {preset.name}
                      </span>
                      {preset.category && (
                        <span className="px-1.5 py-0.2 text-[9px] font-medium rounded bg-slate-800 text-slate-400 border border-slate-700">
                          {preset.category}
                        </span>
                      )}
                      {isActive && (
                        <span className="px-1.5 py-0.2 text-[9px] font-bold rounded bg-amber-500 text-slate-950">
                          ACTIVO
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">
                      {preset.description}
                    </p>

                    {/* Param Snapshot Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                        EV: {preset.params.exposure > 0 ? `+${preset.params.exposure}` : preset.params.exposure}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                        Sombras: {preset.params.shadows > 0 ? `+${preset.params.shadows}` : preset.params.shadows}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                        Nitidez: {preset.params.sharpening}%
                      </span>
                      {preset.params.preserveFaces && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          👤 Rostros
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleApply(preset)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 border border-slate-700 transition-all flex items-center gap-1"
                      title="Cargar y aplicar estos parámetros"
                    >
                      <Sliders className="w-3 h-3" />
                      <span>Cargar</span>
                    </button>

                    {!preset.isBuiltIn && (
                      <button
                        onClick={() => handleDeletePreset(preset.id, preset.name)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Eliminar preset personalizado"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Tools: Export / Import JSON */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1 text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          {customPresets.length} presets personalizados guardados
        </span>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1 cursor-pointer hover:text-amber-400 transition-colors">
            <Upload className="w-3 h-3" />
            <span>Importar</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportPresets}
              className="hidden"
            />
          </label>

          <button
            onClick={handleExportPresets}
            className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            title="Exportar todos los presets en archivo JSON"
          >
            <Download className="w-3 h-3" />
            <span>Exportar JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
};
