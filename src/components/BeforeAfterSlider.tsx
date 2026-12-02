import React, { useState, useRef } from 'react';
import { Columns, ZoomIn, ZoomOut, RotateCcw, Sparkles, CheckCircle2, Eye, Upload } from 'lucide-react';
import { buildCSSFilterString } from '../utils/imageUtils';
import { TechnicalParams } from '../types';

interface BeforeAfterSliderProps {
  originalUrl: string;
  enhancedUrl?: string;
  params: TechnicalParams;
  isAIProcessed: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  originalUrl,
  enhancedUrl,
  params,
  isAIProcessed,
}) => {
  const [viewMode, setViewMode] = useState<'sideBySide' | 'original' | 'enhanced'>('sideBySide');
  const [zoom, setZoom] = useState<number>(1); // 1x to 6x zoom affecting both sides equally

  const containerRef = useRef<HTMLDivElement>(null);
  const currentEnhanced = enhancedUrl || originalUrl;
  const cssFilter = buildCSSFilterString(params);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.5, 6));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.5, 1));
  const handleResetZoom = () => setZoom(1);

  if (!originalUrl) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[480px] bg-slate-950 rounded-2xl border border-slate-800/80 p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
          <Upload className="w-8 h-8 animate-bounce" />
        </div>
        <h3 className="text-base font-bold text-slate-100 mb-2">
          Ninguna fotografía cargada
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mb-4">
          Sube una fotografía usando el panel superior para activar la vista lado a lado, los ajustes técnicos y los presets profesionales.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Top Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 p-2 px-3 rounded-xl">
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setViewMode('sideBySide')}
            className={`px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'sideBySide' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Vista lado a lado simultánea"
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Lado a Lado</span>
          </button>

          <button
            onClick={() => setViewMode('original')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
              viewMode === 'original' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Solo Original
          </button>

          <button
            onClick={() => setViewMode('enhanced')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
              viewMode === 'enhanced' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Solo Corregida
          </button>
        </div>

        {/* Right side synchronous zoom controls up to 6.0x */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              className="p-1 text-slate-300 hover:text-white disabled:opacity-30 transition-colors"
              title="Reducir zoom"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-mono font-bold text-amber-400 min-w-[42px] text-center">
              {zoom.toFixed(1)}x
            </span>
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 6}
              className="p-1 text-slate-300 hover:text-white disabled:opacity-30 transition-colors"
              title="Ampliar zoom hasta 6.0x (afecta por igual a ambos lados)"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoom > 1 && (
              <button
                onClick={handleResetZoom}
                className="p-1 text-slate-400 hover:text-white transition-colors border-l border-slate-800 ml-1 pl-1.5"
                title="Restablecer zoom"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 hidden sm:flex items-center gap-1">
            {isAIProcessed ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> IA
              </span>
            ) : (
              <span className="text-amber-400 flex items-center gap-1">
                <Eye className="w-3 h-3" /> Vista Previa
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Canvas Display Container */}
      <div
        ref={containerRef}
        className="relative flex-1 min-h-[460px] max-h-[640px] bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden select-none flex items-center justify-center group"
      >
        {viewMode === 'sideBySide' ? (
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-2 p-2 bg-slate-950 overflow-auto">
            {/* Left side: Original */}
            <div className="relative h-full min-h-[380px] bg-black/60 rounded-xl overflow-hidden flex items-center justify-center border border-slate-800">
              <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-slate-900/90 text-slate-300 backdrop-blur-md border border-slate-700 shadow-md">
                ORIGINAL ({zoom.toFixed(1)}x)
              </span>
              <div
                className="w-full h-full flex items-center justify-center overflow-auto p-4"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.15s ease-out' }}
              >
                <img
                  src={originalUrl}
                  alt="Fotografía Original"
                  className="max-w-full max-h-full object-contain pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right side: Enhanced with identical zoom */}
            <div className="relative h-full min-h-[380px] bg-black/60 rounded-xl overflow-hidden flex items-center justify-center border border-amber-900/40">
              <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-amber-950/90 text-amber-300 backdrop-blur-md border border-amber-800 shadow-md">
                CORREGIDA ({zoom.toFixed(1)}x)
              </span>
              <div
                className="w-full h-full flex items-center justify-center overflow-auto p-4"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.15s ease-out' }}
              >
                <img
                  src={currentEnhanced}
                  style={{ filter: cssFilter }}
                  alt="Fotografía Corregida"
                  className="max-w-full max-h-full object-contain pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        ) : viewMode === 'original' ? (
          <div className="relative w-full h-full flex items-center justify-center p-2 overflow-auto">
            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-slate-900/90 text-slate-200 border border-slate-700 shadow-md">
              ORIGINAL ({zoom.toFixed(1)}x)
            </span>
            <div
              className="w-full h-full flex items-center justify-center p-4"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.15s ease-out' }}
            >
              <img
                src={originalUrl}
                alt="Fotografía Original"
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center p-2 overflow-auto">
            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-950/90 text-amber-300 border border-amber-800 shadow-md">
              CORREGIDA ({zoom.toFixed(1)}x)
            </span>
            <div
              className="w-full h-full flex items-center justify-center p-4"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.15s ease-out' }}
            >
              <img
                src={currentEnhanced}
                style={{ filter: cssFilter }}
                alt="Fotografía Corregida"
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Info bar */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Fidelidad Documental 100% Garantizada</span>
        </span>
        <span className="font-mono text-[11px] text-slate-500">
          {zoom > 1 ? `Zoom Sincronizado ${zoom.toFixed(1)}x (hasta 6.0x)` : 'Vista lado a lado simultánea'}
        </span>
      </div>
    </div>
  );
};
