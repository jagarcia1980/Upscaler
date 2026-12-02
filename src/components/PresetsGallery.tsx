import React from 'react';
import { Bookmark, Sparkles, Sliders, Star, Check, Zap } from 'lucide-react';
import { TechnicalParams, TechnicalPreset } from '../types';
import { BUILT_IN_PRESETS } from './PresetsPanel';

interface PresetsGalleryProps {
  currentParams: TechnicalParams;
  onApplyPreset: (params: TechnicalParams, presetName: string) => void;
  customPresets?: TechnicalPreset[];
}

export const PresetsGallery: React.FC<PresetsGalleryProps> = ({
  currentParams,
  onApplyPreset,
  customPresets = [],
}) => {
  const allPresets = [...BUILT_IN_PRESETS, ...customPresets];

  // Helper to check if current params match a preset
  const isPresetActive = (p: TechnicalPreset) => {
    return (
      currentParams.exposure === p.params.exposure &&
      currentParams.shadows === p.params.shadows &&
      currentParams.highlights === p.params.highlights &&
      currentParams.sharpening === p.params.sharpening &&
      currentParams.clarity === p.params.clarity &&
      currentParams.mode === p.params.mode
    );
  };

  return (
    <div id="presets-gallery" className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            Galería de Presets de Corrección Técnica
          </h3>
        </div>
        <span className="text-[11px] text-slate-400">
          Haz clic en cualquier perfil para aplicar ajustes instantáneos
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {allPresets.map((preset) => {
          const isActive = isPresetActive(preset);
          return (
            <button
              key={preset.id}
              onClick={() => onApplyPreset(preset.params, preset.name)}
              className={`group relative p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                isActive
                  ? 'bg-amber-500/15 border-amber-500 ring-2 ring-amber-500/30 shadow-lg shadow-amber-950/40'
                  : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 hover:border-amber-500/40'
              }`}
            >
              {/* Category Pill & Active Indicator */}
              <div>
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                    {preset.isBuiltIn ? (
                      <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400/20" />
                    ) : (
                      <Bookmark className="w-2.5 h-2.5 text-sky-400" />
                    )}
                    {preset.category || 'General'}
                  </span>

                  {isActive ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                      <Check className="w-3 h-3" /> ACTIVO
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500 group-hover:text-amber-400 transition-colors flex items-center gap-0.5 opacity-0 group-hover:opacity-100">
                      <Zap className="w-3 h-3" /> Aplicar
                    </span>
                  )}
                </div>

                <h4 className="text-xs font-bold text-slate-100 group-hover:text-amber-300 transition-colors mb-1">
                  {preset.name}
                </h4>

                <p className="text-[11px] text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                  {preset.description}
                </p>
              </div>

              {/* Technical Badges */}
              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1 text-[10px] font-mono text-slate-400">
                <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                  EV {preset.params.exposure >= 0 ? `+${preset.params.exposure}` : preset.params.exposure}
                </span>
                <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                  Som {preset.params.shadows >= 0 ? `+${preset.params.shadows}` : preset.params.shadows}
                </span>
                <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                  Nit {preset.params.sharpening}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
