import React from 'react';
import { Camera, ShieldCheck, FileCode, RotateCcw, Download, Undo2, Redo2, Bookmark, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onOpenPromptModal: () => void;
  onResetParams: () => void;
  onExport: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  isProcessing: boolean;
  hasImage: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPromptModal,
  onResetParams,
  onExport,
  onUndo,
  onRedo,
  canUndo = false,
  canRedo = false,
  isProcessing,
  hasImage,
  theme,
  onToggleTheme,
}) => {
  const isLight = theme === 'light';

  return (
    <header className={`sticky top-0 z-35 backdrop-blur-md border-b px-4 lg:px-8 py-3 transition-all ${
      isLight ? 'bg-white/95 border-slate-200 text-slate-900 shadow-sm' : 'bg-slate-900/95 border-slate-800 text-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Left: Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-orange-700 flex items-center justify-center text-white shadow-lg shadow-amber-900/20">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className={`font-bold text-xl tracking-tight flex items-center gap-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Upscaling y Mejorador de Imágenes
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <ShieldCheck className="w-3 h-3" /> No Destructivo
              </span>
            </div>
          </div>
        </div>

        {/* Right: Theme Toggle & Actions & Undo / Redo Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border-slate-700'
            }`}
            title={isLight ? 'Cambiar a Tema Oscuro' : 'Cambiar a Tema Claro'}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isLight ? 'Oscuro' : 'Claro'}</span>
          </button>

          {/* Undo / Redo buttons */}
          <div className={`flex items-center gap-1 p-1 rounded-xl border ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
            <button
              onClick={onUndo}
              disabled={!canUndo || isProcessing}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors disabled:opacity-30 disabled:hover:bg-transparent ${
                isLight ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-200' : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title="Deshacer ajuste (Ctrl+Z)"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Deshacer</span>
            </button>

            <button
              onClick={onRedo}
              disabled={!canRedo || isProcessing}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors disabled:opacity-30 disabled:hover:bg-transparent ${
                isLight ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-200' : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title="Rehacer ajuste (Ctrl+Y)"
            >
              <Redo2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Rehacer</span>
            </button>
          </div>

          <button
            onClick={onOpenPromptModal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
            }`}
            title="Ver las 10 Reglas Fundamentales del Prompt Maestro"
          >
            <FileCode className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span className="hidden sm:inline">Reglas Documentales</span>
          </button>

          {hasImage && (
            <>
              <button
                onClick={onResetParams}
                disabled={isProcessing}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors disabled:opacity-50 ${
                  isLight ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-100' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
                title="Restablecer controles a valores neutros"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Restablecer</span>
              </button>

              <button
                onClick={onExport}
                disabled={isProcessing}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-md shadow-amber-900/20 transition-all disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

