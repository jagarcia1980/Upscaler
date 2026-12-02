import React, { useEffect, useRef, useState } from 'react';
import { Activity, Eye, Info } from 'lucide-react';
import { calculateHistogramData } from '../utils/imageUtils';
import { TechnicalParams } from '../types';

interface HistogramProps {
  imageSrc: string;
  params?: TechnicalParams;
  theme?: 'light' | 'dark';
}

export const Histogram: React.FC<HistogramProps> = ({ imageSrc, params, theme = 'light' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeChannel, setActiveChannel] = useState<'rgb' | 'lum' | 'r' | 'g' | 'b'>('rgb');
  const [hasData, setHasData] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    if (!imageSrc) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    img.onload = () => {
      const hist = calculateHistogramData(img, params);
      if (!hist || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Draw background grid lines
      ctx.strokeStyle = isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += width / 4) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      const drawChannel = (data: number[], color: string, fillStyle?: string) => {
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let i = 0; i < 256; i++) {
          const x = (i / 255) * width;
          const y = height - data[i] * height * 0.95;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        if (fillStyle) {
          ctx.fillStyle = fillStyle;
          ctx.fill();
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      };

      if (activeChannel === 'rgb' || activeChannel === 'r') {
        drawChannel(hist.r, 'rgba(239, 68, 68, 0.9)', 'rgba(239, 68, 68, 0.15)');
      }
      if (activeChannel === 'rgb' || activeChannel === 'g') {
        drawChannel(hist.g, 'rgba(34, 197, 94, 0.9)', 'rgba(34, 197, 94, 0.15)');
      }
      if (activeChannel === 'rgb' || activeChannel === 'b') {
        drawChannel(hist.b, 'rgba(59, 130, 246, 0.9)', 'rgba(59, 130, 246, 0.15)');
      }
      if (activeChannel === 'lum') {
        drawChannel(hist.lum, 'rgba(245, 158, 11, 0.9)', 'rgba(245, 158, 11, 0.2)');
      }

      setHasData(true);
    };
  }, [imageSrc, activeChannel, JSON.stringify(params), isLight]);

  return (
    <div className={`border rounded-xl p-3 shadow-sm ${isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-900 border-slate-800 text-slate-100 shadow-inner'}`}>
      <div className="flex items-center justify-between mb-2">
        <div className={`flex items-center gap-1.5 text-xs font-semibold ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>
          <Activity className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
          <span>Histrograma Tonal</span>
        </div>
        <div className={`flex items-center gap-1 p-0.5 rounded-md border text-[10px] ${isLight ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-slate-950 border-slate-800 text-slate-300'}`}>
          <button
            onClick={() => setActiveChannel('rgb')}
            className={`px-1.5 py-0.5 rounded ${
              activeChannel === 'rgb' ? 'bg-amber-500 text-slate-950 font-bold' : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            RGB
          </button>
          <button
            onClick={() => setActiveChannel('lum')}
            className={`px-1.5 py-0.5 rounded ${
              activeChannel === 'lum' ? 'bg-amber-500 text-slate-950 font-bold' : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            LUM
          </button>
        </div>
      </div>

      <div className={`relative h-20 rounded-lg border overflow-hidden flex items-center justify-center ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800/80'}`}>
        <canvas ref={canvasRef} width={256} height={80} className="w-full h-full block" />
        {!hasData && <span className="text-xs text-slate-400 font-mono">Cargando histograma...</span>}
      </div>

      <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1 px-0.5">
        <span>0 (Sombras)</span>
        <span>128 (Medios Tonos)</span>
        <span>255 (Luces)</span>
      </div>
    </div>
  );
};
