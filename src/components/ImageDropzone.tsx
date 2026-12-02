import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, Sparkles, CheckCircle2, FileImage, RefreshCw, Loader2 } from 'lucide-react';
import { fileToBase64 } from '../utils/imageUtils';

interface ImageDropzoneProps {
  onSelectPhoto: (url: string, title?: string, base64?: string) => void;
  selectedPhotoUrl?: string;
  selectedPhotoName?: string;
}

export const ImageDropzone: React.FC<ImageDropzoneProps> = ({
  onSelectPhoto,
  selectedPhotoUrl,
  selectedPhotoName,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadInfo, setUploadInfo] = useState<{
    name: string;
    sizeKb: number;
    type: string;
  } | null>(null);

  const processFile = async (file: File) => {
    setIsLoading(true);
    try {
      const base64 = await fileToBase64(file);
      const sizeKb = Math.round(file.size / 1024);
      setUploadInfo({
        name: file.name,
        sizeKb,
        type: file.type || 'image/jpeg',
      });
      onSelectPhoto(base64, file.name, base64);
    } catch (err) {
      console.error('Error reading image file:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  return (
    <div className="space-y-2">
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Main Upload Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all group relative overflow-hidden ${
          selectedPhotoUrl
            ? 'border-amber-500/40 bg-slate-900/80 hover:bg-slate-900'
            : 'border-slate-800 hover:border-amber-500/50 bg-slate-900/60 hover:bg-slate-900'
        }`}
      >
        {isLoading ? (
          <div className="py-4 flex flex-col items-center justify-center space-y-2 animate-fade-in">
            <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
            <span className="text-xs font-semibold text-slate-200">
              Cargando e interpretando imagen...
            </span>
          </div>
        ) : selectedPhotoUrl ? (
          /* Success Feedback Banner */
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-left px-2 py-1 animate-fade-in">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden shrink-0">
                <img
                  src={selectedPhotoUrl}
                  alt="Vista previa"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-emerald-500/10" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-100 truncate max-w-[240px] sm:max-w-md">
                    {uploadInfo?.name || selectedPhotoName || 'Fotografía seleccionada'}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Cargada con éxito
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 flex items-center gap-2 font-mono">
                  <span>{uploadInfo?.sizeKb ? `${uploadInfo.sizeKb} KB` : 'Imagen HD'}</span>
                  <span>•</span>
                  <span>Formato listo para corrección no destructiva</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Cambiar imagen</span>
            </button>
          </div>
        ) : (
          /* Empty State Prompt */
          <div>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform">
              <UploadCloud className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-bold text-slate-100 mb-1">
              Haz clic o arrastra tu fotografía para comenzar la mejora
            </h3>
            <p className="text-[11px] text-slate-400 max-w-md mx-auto mb-2">
              Soporta JPG, PNG, WEBP en alta resolución. Fidelidad documental garantizada.
            </p>
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-500 text-slate-950">
              Seleccionar Foto Local
            </span>
          </div>
        )}
      </div>
    </div>
  );
};


