import { TechnicalParams } from '../types';

export function calculateHistogramData(imgElement: HTMLImageElement, params?: TechnicalParams) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  // Use a reasonable sample size for high performance
  const sampleWidth = 256;
  const sampleHeight = Math.round((imgElement.naturalHeight / imgElement.naturalWidth) * sampleWidth) || 256;

  canvas.width = sampleWidth;
  canvas.height = sampleHeight;

  if (params) {
    const filterStr = buildCSSFilterString(params);
    if (filterStr && filterStr !== 'none') {
      ctx.filter = filterStr;
    }
  }

  ctx.drawImage(imgElement, 0, 0, sampleWidth, sampleHeight);

  try {
    const imageData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
    const data = imageData.data;

    const r = new Array(256).fill(0);
    const g = new Array(256).fill(0);
    const b = new Array(256).fill(0);
    const lum = new Array(256).fill(0);

    for (let i = 0; i < data.length; i += 4) {
      const red = data[i];
      const green = data[i + 1];
      const blue = data[i + 2];
      const l = Math.round(0.299 * red + 0.587 * green + 0.114 * blue);

      r[red]++;
      g[green]++;
      b[blue]++;
      lum[l]++;
    }

    const maxVal = Math.max(...r, ...g, ...b, ...lum, 1);

    return {
      r: r.map((val) => val / maxVal),
      g: g.map((val) => val / maxVal),
      b: b.map((val) => val / maxVal),
      lum: lum.map((val) => val / maxVal),
    };
  } catch (e) {
    console.error('Error reading canvas image data:', e);
    return null;
  }
}

export function buildCSSFilterString(params: TechnicalParams): string {
  // Convert -100 to 100 scales to standard CSS filter values with vivid impact
  const brightness = 100 + params.exposure * 0.9;
  const contrast = 100 + (params.clarity * 0.8) + (params.shadows * 0.4) - (params.highlights * 0.4);
  const saturation = 100 + params.saturation * 1.5;
  
  // Hue rotate for temperature/tint simulation
  const hueRotate = params.temperature * 0.4;
  const sepia = params.temperature > 0 ? params.temperature * 0.25 : 0;

  return `brightness(${brightness.toFixed(1)}%) contrast(${contrast.toFixed(1)}%) saturate(${saturation.toFixed(1)}%) sepia(${sepia.toFixed(1)}%) hue-rotate(${hueRotate.toFixed(1)}deg)`;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

export async function exportEnhancedImageFullSize(
  imageUrl: string,
  filterString: string,
  originalName: string
): Promise<void> {
  const baseName = originalName ? originalName.replace(/\.[^/.]+$/, '') : 'imagen_corregida';
  const fileName = `${baseName}_hd.png`;

  try {
    const img = new Image();
    if (!imageUrl.startsWith('data:') && !imageUrl.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }

    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = (e) => reject(e);
      img.src = imageUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || img.width || 1920;
    canvas.height = img.naturalHeight || img.height || 1080;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      if (filterString && filterString !== 'none') {
        ctx.filter = filterString;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      await new Promise<void>((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Canvas toBlob failed'));
            return;
          }
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
          resolve();
        }, 'image/png');
      });
      return;
    }
  } catch (err) {
    console.warn('Canvas export failed, attempting direct blob/image download:', err);
  }

  // Fallback: fetch original or download direct URL
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
  } catch (fallbackErr) {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = fileName;
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

export async function upscaleImage25x(
  imageUrl: string,
  filterString: string
): Promise<string> {
  const img = new Image();
  if (!imageUrl.startsWith('data:') && !imageUrl.startsWith('blob:')) {
    img.crossOrigin = 'anonymous';
  }

  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = (e) => reject(e);
    img.src = imageUrl;
  });

  const canvas = document.createElement('canvas');
  const w = img.naturalWidth || img.width || 1920;
  const h = img.naturalHeight || img.height || 1080;
  canvas.width = Math.round(w * 2.5);
  canvas.height = Math.round(h * 2.5);

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Could not get canvas context for upscaling');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (filterString && filterString !== 'none') {
    ctx.filter = filterString;
  }

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Upscaling blob creation failed'));
        return;
      }
      resolve(URL.createObjectURL(blob));
    }, 'image/png');
  });
}


