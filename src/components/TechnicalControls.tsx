import React from 'react';
import {
  Sliders,
  Sun,
  Moon,
  Thermometer,
  Eye,
  ShieldCheck,
  Sparkles,
  Zap,
  SlidersHorizontal,
  Flame,
  Check,
} from 'lucide-react';
import { TechnicalParams, PipelineMode } from '../types';

interface TechnicalControlsProps {
  params: TechnicalParams;
  onChange: (newParams: TechnicalParams) => void;
  onApplyAI: () => void;
  isProcessing: boolean;
  theme?: 'light' | 'dark';
}

export const TechnicalControls: React.FC<TechnicalControlsProps> = ({
  params,
  onChange,
  onApplyAI,
  isProcessing,
  theme = 'light',
}) => {
  const isLight = theme === 'light';
  const updateParam = <K extends keyof TechnicalParams>(key: K, value: TechnicalParams[K]) => {
    onChange({ ...params, [key]: value });
  };

  const applyPreset = (preset: 'arch' | 'shadow' | 'documentary' | 'portrait') => {
    switch (preset) {
      case 'arch':
        onChange({
          ...params,
          exposure: +5,
          highlights: -35,
          shadows: +45,
          temperature: -5,
          clarity: +25,
          sharpening: +35,
          noiseReduction: +30,
          mode: 'architectural',
        });
        break;
      case 'shadow':
        onChange({
          ...params,
          exposure: +15,
          highlights: -40,
          shadows: +65,
          temperature: 0,
          clarity: +15,
          sharpening: +20,
          noiseReduction: +40,
          mode: 'shadow_recovery',
        });
        break;
      case 'documentary':
        onChange({
          ...params,
          exposure: 0,
          highlights: -20,
          shadows: +25,
          temperature: 0,
          saturation: +5,
          clarity: +10,
          sharpening: +15,
          noiseReduction: +20,
          mode: 'documentary',
        });
        break;
      case 'portrait':
        onChange({
          ...params,
          exposure: +5,
          highlights: -15,
          shadows: +20,
          temperature: +5,
          saturation: 0,
          clarity: 0,
          sharpening: +10,
          noiseReduction: +25,
          preserveFaces: true,
          mode: 'balanced',
        });
        break;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-5 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-amber-400" />
          <h2 className="font-bold text-sm text-slate-100">Intervención Técnica Mínima</h2>
        </div>
        <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2 py-1 rounded-md border border-slate-800">
          Regla 9: Exposición → Ruido
        </span>
      </div>

      {/* Presets Row */}
      <div>
        <label className="text-xs font-semibold text-slate-300 block mb-2">
          Ajustes Rápidos de Escena
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => applyPreset('arch')}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left transition-colors group"
          >
            <span className="block text-xs font-semibold text-slate-200 group-hover:text-amber-400">
              🏛️ Fachada / Piedra
            </span>
            <span className="text-[10px] text-slate-400">Relieve + Sombras en Arcos</span>
          </button>

          <button
            onClick={() => applyPreset('shadow')}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left transition-colors group"
          >
            <span className="block text-xs font-semibold text-slate-200 group-hover:text-amber-400">
              🌑 Recuperación Sombras
            </span>
            <span className="text-[10px] text-slate-400">Detalle en sombras profundas</span>
          </button>

          <button
            onClick={() => applyPreset('documentary')}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left transition-colors group"
          >
            <span className="block text-xs font-semibold text-slate-200 group-hover:text-amber-400">
              📷 Documental Urbano
            </span>
            <span className="text-[10px] text-slate-400">Balance Neutro y Fidelidad</span>
          </button>

          <button
            onClick={() => applyPreset('portrait')}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left transition-colors group"
          >
            <span className="block text-xs font-semibold text-slate-200 group-hover:text-amber-400">
              👤 Protección Facial
            </span>
            <span className="text-[10px] text-slate-400">Tonalidad Piel Natural</span>
          </button>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="space-y-4">
        {/* Exposición */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-amber-400" /> Exposición (EV)
            </span>
            <span className="font-mono text-slate-400">
              {params.exposure > 0 ? `+${params.exposure}` : params.exposure}
            </span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={params.exposure}
            onChange={(e) => updateParam('exposure', Number(e.target.value))}
            className="w-full accent-amber-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Altas Luces / Highlights */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-sky-400" /> Altas Luces (Recuperación)
            </span>
            <span className="font-mono text-slate-400">{params.highlights}</span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={params.highlights}
            onChange={(e) => updateParam('highlights', Number(e.target.value))}
            className="w-full accent-sky-400 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Sombras / Shadows */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Moon className="w-3.5 h-3.5 text-indigo-400" /> Sombras (Elevación)
            </span>
            <span className="font-mono text-slate-400">
              {params.shadows > 0 ? `+${params.shadows}` : params.shadows}
            </span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={params.shadows}
            onChange={(e) => updateParam('shadows', Number(e.target.value))}
            className="w-full accent-indigo-400 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Balance de Blancos / Temperature */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Thermometer className="w-3.5 h-3.5 text-orange-400" /> Balance Temperatura
            </span>
            <span className="font-mono text-slate-400">{params.temperature}</span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={params.temperature}
            onChange={(e) => updateParam('temperature', Number(e.target.value))}
            className="w-full accent-orange-400 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Claridad / Microcontraste */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" /> Claridad & Microcontraste
            </span>
            <span className="font-mono text-slate-400">{params.clarity}</span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={params.clarity}
            onChange={(e) => updateParam('clarity', Number(e.target.value))}
            className="w-full accent-emerald-400 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Nitidez & Reducción de Ruido */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
          <div>
            <div className="flex justify-between text-[11px] mb-1 text-slate-300">
              <span>Nitidez Arq.</span>
              <span className="font-mono text-slate-400">{params.sharpening}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={params.sharpening}
              onChange={(e) => updateParam('sharpening', Number(e.target.value))}
              className="w-full accent-amber-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[11px] mb-1 text-slate-300">
              <span>De-Noise Adapt.</span>
              <span className="font-mono text-slate-400">{params.noiseReduction}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={params.noiseReduction}
              onChange={(e) => updateParam('noiseReduction', Number(e.target.value))}
              className="w-full accent-sky-400 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Face Protection Toggle (Rule 7) */}
      <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <div>
            <span className="text-xs font-semibold text-slate-200 block">
              Protección de Personas (Regla 7)
            </span>
            <span className="text-[10px] text-slate-400">
              Bloquea modificaciones en rostros, expresiones y vestimenta.
            </span>
          </div>
        </div>
        <button
          onClick={() => updateParam('preserveFaces', !params.preserveFaces)}
          className={`w-11 h-6 rounded-full p-1 transition-colors ${
            params.preserveFaces ? 'bg-emerald-500' : 'bg-slate-800'
          }`}
        >
          <div
            className={`w-4 h-4 rounded-full bg-white transition-transform ${
              params.preserveFaces ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Primary Action Button: Execute Gemini AI Maestro */}
      <button
        onClick={onApplyAI}
        disabled={isProcessing}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold text-sm shadow-lg shadow-amber-900/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50 active:scale-[0.99]"
      >
        {isProcessing ? (
          <>
            <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            <span>Procesando con Gemini AI Maestro...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>EJECUTAR MEJORA MAESTRO NO DESTRUCTIVA</span>
          </>
        )}
      </button>
    </div>
  );
};
