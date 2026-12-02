import React from 'react';
import { ShieldCheck, CheckCircle, AlertCircle, Sparkles, Building2, UserCheck, Cpu, Info } from 'lucide-react';
import { AnalysisReport } from '../types';

interface AnalysisReportCardProps {
  report?: AnalysisReport;
  isAnalyzing: boolean;
  onAnalyze: () => void;
  theme?: 'light' | 'dark';
}

export const AnalysisReportCard: React.FC<AnalysisReportCardProps> = ({
  report,
  isAnalyzing,
  onAnalyze,
  theme = 'light',
}) => {
  const isLight = theme === 'light';

  return (
    <div className={`border rounded-2xl p-5 flex flex-col gap-4 shadow-sm ${isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-900 border-slate-800 text-slate-100 shadow-xl'}`}>
      <div className={`flex items-center justify-between border-b pb-3 ${isLight ? 'border-slate-200' : 'border-slate-800'}`}>
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-500 dark:text-amber-400" />
          <h2 className={`font-bold text-sm ${isLight ? 'text-slate-900' : 'text-slate-100'}`}>Diagnóstico Tónico Gemini</h2>
        </div>
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition-colors disabled:opacity-50 ${
            isLight
              ? 'bg-slate-100 hover:bg-slate-200 text-amber-600 border-slate-200'
              : 'bg-slate-800 hover:bg-slate-700 text-amber-400 border-slate-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isAnalyzing ? 'Analizando...' : 'Analizar Foto'}</span>
        </button>
      </div>

      {!report ? (
        <div className={`p-6 rounded-xl text-center space-y-2 border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/60 border-slate-800/80'}`}>
          <Info className="w-6 h-6 text-slate-400 mx-auto" />
          <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            Haz clic en <span className="text-amber-600 dark:text-amber-400 font-semibold">"Analizar Foto"</span> para obtener un desglose técnico tónico según el Prompt Maestro.
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          {/* Main metrics grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
              <span className="text-[10px] text-slate-500 uppercase font-mono block">Exposición EV</span>
              <span className={`font-semibold text-xs block mt-0.5 ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>
                {report.exposureEV || '0.0 EV (Aceptable)'}
              </span>
            </div>

            <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
              <span className="text-[10px] text-slate-500 uppercase font-mono block">Balance Blancos</span>
              <span className={`font-semibold text-xs block mt-0.5 ${isLight ? 'text-slate-900' : 'text-slate-200'}`}>
                {report.whiteBalanceKelvin || '5500K (Neutro)'}
              </span>
            </div>

            <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'}`}>
              <span className="text-[10px] text-slate-500 uppercase font-mono block">Sujetos / Rostros</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1 mt-0.5">
                <UserCheck className="w-3.5 h-3.5" />
                {report.faceCount || 0} Protegidos (Regla 7)
              </span>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-mono block">Rango Dinámico</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-400 h-full rounded-full"
                    style={{ width: `${report.dynamicRangeScore || 75}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-slate-300">
                  {report.dynamicRangeScore || 75}%
                </span>
              </div>
            </div>
          </div>

          {/* Diagnosis Summary */}
          {report.diagnosisSummary && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-200 text-xs leading-relaxed">
              <span className="font-bold text-amber-400 block mb-1">Diagnóstico Maestro:</span>
              {report.diagnosisSummary}
            </div>
          )}

          {/* Architectural elements tags */}
          {report.architecturalElementsFound && report.architecturalElementsFound.length > 0 && (
            <div>
              <span className="text-[11px] font-semibold text-slate-300 block mb-1.5 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-sky-400" /> Elementos Clave Preservados:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {report.architecturalElementsFound.map((elem, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-950 border border-slate-800 text-slate-300"
                  >
                    {elem}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Rule Compliance Checks list */}
          {report.ruleChecks && report.ruleChecks.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-semibold text-slate-300 block mb-1">
                Verificación de Reglas de Inviolabilidad:
              </span>
              <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                {report.ruleChecks.map((check, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 bg-slate-950 rounded-lg border border-slate-800/80 flex items-start gap-2"
                  >
                    {check.status === 'passed' ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-semibold text-[11px] text-slate-200 block">
                        Regla {check.ruleId}: {check.ruleTitle}
                      </span>
                      <span className="text-[10px] text-slate-400 leading-tight block">
                        {check.note}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
