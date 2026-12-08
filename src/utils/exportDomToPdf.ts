import { jsPDF } from 'jspdf';
import { domToCanvas } from 'modern-screenshot';
import { getLightModeLogoUrl } from '../components/BrandLogo';
import { ClinicConfig } from '../types/manual';

const A4_W = 210;
const A4_H = 297;
const MARGIN_X = 12;
const CONTENT_W = A4_W - MARGIN_X * 2; // 186mm
const TOP_MARGIN = 19; // space for running header + Dr. Artelho logo
const BOTTOM_MARGIN = 14; // space for institutional footer
const MAX_BODY_H = A4_H - TOP_MARGIN - BOTTOM_MARGIN; // 264mm
const CAPTURE_SCALE = 1.75;

let cachedFontCssPromise: Promise<string> | null = null;
let cachedDarkLogoDataUrl: string | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function getEmbeddedFontCss(): Promise<string> {
  if (cachedFontCssPromise) return cachedFontCssPromise;

  cachedFontCssPromise = (async () => {
    const specs = [
      { family: 'ManualSans', weight: '400 500', style: 'normal', url: '/fonts/NotoSans-Regular.ttf' },
      { family: 'ManualSans', weight: '600 800', style: 'normal', url: '/fonts/NotoSans-Bold.ttf' },
      { family: 'ManualSans', weight: '400 500', style: 'italic', url: '/fonts/NotoSans-Italic.ttf' },
      { family: 'ManualSans', weight: '600 800', style: 'italic', url: '/fonts/NotoSans-BoldItalic.ttf' },
      { family: 'ManualSerif', weight: '500 800', style: 'normal', url: '/fonts/NotoSerifDisplay-Bold.ttf' },
      { family: 'ManualSerif', weight: '400 500', style: 'italic', url: '/fonts/NotoSerifDisplay-Italic.ttf' },
      { family: 'ManualSerif', weight: '600 800', style: 'italic', url: '/fonts/NotoSerifDisplay-BoldItalic.ttf' },
      { family: 'ManualMono', weight: '400 500', style: 'normal', url: '/fonts/JetBrainsMono-Regular.ttf' },
      { family: 'ManualMono', weight: '600 800', style: 'normal', url: '/fonts/JetBrainsMono-Bold.ttf' },
    ];

    const rules = await Promise.all(
      specs.map(async (s) => {
        try {
          const res = await fetch(s.url);
          if (!res.ok) return '';
          const b64 = arrayBufferToBase64(await res.arrayBuffer());
          return `@font-face { font-family: "${s.family}"; font-weight: ${s.weight}; font-style: ${s.style}; src: url("data:font/ttf;base64,${b64}") format("truetype"); }`;
        } catch {
          return '';
        }
      })
    );

    return rules.filter(Boolean).join('\n');
  })();

  return cachedFontCssPromise;
}

async function getDarkLogoDataUrl(): Promise<string | null> {
  if (cachedDarkLogoDataUrl) return cachedDarkLogoDataUrl;
  try {
    const res = await fetch('/assets/aistudio/artelhio_185841ef.png');
    if (!res.ok) return null;
    const blob = await res.blob();
    cachedDarkLogoDataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });
    return cachedDarkLogoDataUrl || null;
  } catch {
    return null;
  }
}

interface CaptureUnit {
  el: HTMLElement;
  kind: 'full-dark' | 'chapter-start' | 'sumario' | 'sim' | 'block';
  label: string;
  isHeading?: boolean;
}

interface SafeBreakInfo {
  safeBreaksPx: number[];
  theadBottomPx: number;
  theadTopPx: number;
}

/**
 * Extracts exact pixel Y break boundaries in canvas pixel coordinates from live DOM geometry
 * (between table <tr> rows and between CSS grid rows), eliminating mid-card or mid-text slicing.
 */
function extractSafeBreakInfo(el: HTMLElement): SafeBreakInfo {
  const elRect = el.getBoundingClientRect();
  const breaksSet = new Set<number>();
  let theadTopPx = 0;
  let theadBottomPx = 0;

  // 1. Check for table rows
  const table = el.tagName.toLowerCase() === 'table' ? el : el.querySelector('table');
  if (table) {
    const thead = table.querySelector('thead');
    if (thead) {
      const thRect = thead.getBoundingClientRect();
      theadTopPx = Math.max(0, Math.round((thRect.top - elRect.top) * CAPTURE_SCALE));
      theadBottomPx = Math.max(0, Math.round((thRect.bottom - elRect.top) * CAPTURE_SCALE));
    }
    const rows = Array.from(table.querySelectorAll('tbody > tr'));
    for (let i = 0; i < rows.length - 1; i++) {
      const r = rows[i].getBoundingClientRect();
      const next = rows[i + 1].getBoundingClientRect();
      const midY = (r.bottom + next.top) / 2;
      const py = Math.round((midY - elRect.top) * CAPTURE_SCALE);
      if (py > theadBottomPx + 8) breaksSet.add(py);
    }
  }

  // 2. Check for multi-column or single-column .grid blocks
  const grids = el.classList.contains('grid')
    ? [el]
    : Array.from(el.querySelectorAll(':scope > .grid, :scope > div > .grid'));

  for (const grid of grids) {
    const children = Array.from(grid.children) as HTMLElement[];
    if (children.length <= 1) continue;

    // Group grid items into visual rows by Y top coordinate (within 6px)
    const visualRows: { top: number; bottom: number }[] = [];
    for (const ch of children) {
      const r = ch.getBoundingClientRect();
      const existing = visualRows.find((vr) => Math.abs(vr.top - r.top) < 6);
      if (existing) {
        existing.top = Math.min(existing.top, r.top);
        existing.bottom = Math.max(existing.bottom, r.bottom);
      } else {
        visualRows.push({ top: r.top, bottom: r.bottom });
      }
    }
    visualRows.sort((a, b) => a.top - b.top);

    for (let i = 0; i < visualRows.length - 1; i++) {
      const gapMid = (visualRows[i].bottom + visualRows[i + 1].top) / 2;
      const py = Math.round((gapMid - elRect.top) * CAPTURE_SCALE);
      if (py > 12) breaksSet.add(py);
    }
  }

  return {
    safeBreaksPx: Array.from(breaksSet).sort((a, b) => a - b),
    theadTopPx,
    theadBottomPx,
  };
}

function collectCaptureUnits(root: HTMLElement): CaptureUnit[] {
  const units: CaptureUnit[] = [];

  const capa = root.querySelector('#capa') as HTMLElement | null;
  if (capa) units.push({ el: capa, kind: 'full-dark', label: 'Capa Institucional' });

  const sumario = root.querySelector('#sumario') as HTMLElement | null;
  if (sumario) units.push({ el: sumario, kind: 'sumario', label: 'Sumário e Contextualização' });

  for (let i = 1; i <= 29; i++) {
    const sec = root.querySelector(`#cap-${i}`) as HTMLElement | null;
    if (!sec) continue;

    const banner = sec.querySelector(':scope > .a4-dark-sheet') as HTMLElement | null;
    if (banner) {
      units.push({
        el: banner,
        kind: 'chapter-start',
        label: `Capítulo ${i.toString().padStart(2, '0')}`,
      });
    }

    // Chapter 24 renders WhatsAppSimulationCard <article> elements directly
    if (i === 24) {
      const articles = sec.querySelectorAll('article');
      articles.forEach((art, idx) => {
        units.push({
          el: art as HTMLElement,
          kind: 'sim',
          label: `Cap. 24 · Simulação ${(idx + 1).toString().padStart(2, '0')}`,
        });
      });
      continue;
    }

    const sheet = sec.querySelector(':scope > .a4-sheet') as HTMLElement | null;
    if (!sheet) continue;

    const collectChildren = (container: HTMLElement, depth = 0) => {
      const children = Array.from(container.children) as HTMLElement[];
      for (const child of children) {
        if (child.tagName.toLowerCase() === 'footer') continue;
        if (child.classList.contains('no-print')) continue;

        const rect = child.getBoundingClientRect();
        const isGrid = child.classList.contains('grid');

        // Descend ONLY into full-width vertical stack wrappers (never break multi-col .grid into 1-col cards)
        if (!isGrid && rect.height > 900 && depth < 2 && child.children.length > 1) {
          const isVerticalWrapper =
            child.classList.contains('space-y-8') ||
            child.classList.contains('space-y-4') ||
            child.classList.contains('space-y-3') ||
            !!child.querySelector(
              ':scope > .space-y-4, :scope > .space-y-8, :scope > .space-y-3, :scope > .grid'
            );

          if (isVerticalWrapper) {
            collectChildren(child, depth + 1);
            continue;
          }
        }

        const tag = child.tagName.toLowerCase();
        units.push({
          el: child,
          kind: 'block',
          label: `Capítulo ${i.toString().padStart(2, '0')}`,
          isHeading: tag === 'h2' || tag === 'h3' || tag === 'h4',
        });
      }
    };

    collectChildren(sheet, 0);
  }

  const finalPage = root.querySelector('#mensagem-final') as HTMLElement | null;
  if (finalPage) {
    units.push({ el: finalPage, kind: 'full-dark', label: 'Mensagem Final' });
  }

  return units;
}

/**
 * Fallback whitespace scanner used only if no exact DOM break falls within range.
 */
function findCleanSplitY(canvas: HTMLCanvasElement, minY: number, maxY: number): number {
  const ctx = canvas.getContext('2d');
  if (!ctx) return maxY;

  const w = canvas.width;
  const searchStart = Math.max(minY, maxY - 360);
  const searchHeight = maxY - searchStart;
  if (searchHeight <= 0) return maxY;

  const data = ctx.getImageData(0, searchStart, w, searchHeight).data;
  let bestY = maxY;
  let bestScore = -1;

  for (let row = searchHeight - 1; row >= 0; row--) {
    let darkPixels = 0;
    const offset = row * w * 4;
    for (let x = 20; x < w - 20; x += 4) {
      const idx = offset + x * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      if (r < 212 || g < 218 || b < 226) {
        darkPixels++;
      }
    }
    const whitenessScore = w - darkPixels;
    if (darkPixels === 0) {
      return searchStart + row;
    }
    if (whitenessScore > bestScore) {
      bestScore = whitenessScore;
      bestY = searchStart + row;
    }
  }

  return bestY;
}

function sliceCanvasToJpegDataUrl(
  src: HTMLCanvasElement,
  sy: number,
  sh: number,
  theadTopPx = 0,
  theadBottomPx = 0
): { dataUrl: string; totalSlicePx: number } {
  const repeatHeaderH =
    sy > theadBottomPx && theadBottomPx > theadTopPx ? theadBottomPx - theadTopPx : 0;
  const tmp = document.createElement('canvas');
  tmp.width = src.width;
  tmp.height = sh + repeatHeaderH;
  const ctx = tmp.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, tmp.width, tmp.height);

  if (repeatHeaderH > 0) {
    ctx.drawImage(
      src,
      0,
      theadTopPx,
      src.width,
      repeatHeaderH,
      0,
      0,
      src.width,
      repeatHeaderH
    );
  }
  ctx.drawImage(src, 0, sy, src.width, sh, 0, repeatHeaderH, src.width, sh);

  return {
    dataUrl: tmp.toDataURL('image/jpeg', 0.93),
    totalSlicePx: tmp.height,
  };
}

export interface ExportedDomPdfResult {
  blobUrl: string;
  filename: string;
  pageCount: number;
}

const yieldFrame = () => new Promise((r) => setTimeout(r, 0));
const waitPaint = () =>
  new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

export async function exportManualDomToPdf(
  rootElement: HTMLElement,
  config: ClinicConfig,
  onProgress?: (label: string) => void
): Promise<ExportedDomPdfResult> {
  const filename = 'Manual-Excelencia-Atendimento-Dr-Artelho-Guimaraes.pdf';

  onProgress?.('Carregando fontes e logomarca oficial...');
  await document.fonts.ready;
  const [fontCss, lightLogoUrl, darkLogoUrl] = await Promise.all([
    getEmbeddedFontCss(),
    getLightModeLogoUrl(),
    getDarkLogoDataUrl(),
  ]);

  await waitPaint();

  // Temporarily enforce standard 960px desktop presentation width during capture
  const prevWidth = rootElement.style.width;
  const prevMinWidth = rootElement.style.minWidth;
  const currentWidth = rootElement.getBoundingClientRect().width;
  if (currentWidth < 950) {
    rootElement.style.width = '960px';
    rootElement.style.minWidth = '960px';
    await waitPaint();
  }

  try {
    const imgs = Array.from(rootElement.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((res) => {
              img.onload = () => res();
              img.onerror = () => res();
            })
      )
    );

    const sampleBanner = rootElement.querySelector('#cap-1 > .a4-dark-sheet') as HTMLElement | null;
    const sampleSheet = rootElement.querySelector('#cap-1 > .a4-sheet') as HTMLElement | null;
    let referenceSheetInnerPx = 864;
    if (sampleSheet) {
      const style = window.getComputedStyle(sampleSheet);
      const padL = parseFloat(style.paddingLeft) || 0;
      const padR = parseFloat(style.paddingRight) || 0;
      const inner = sampleSheet.getBoundingClientRect().width - padL - padR;
      if (inner > 300) referenceSheetInnerPx = inner;
    }
    const referenceFullPx = sampleBanner ? sampleBanner.getBoundingClientRect().width : 960;

    const units = collectCaptureUnits(rootElement);
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const darkPageIndices = new Set<number>();
    let curY = TOP_MARGIN;
    let isFirstPage = true;

    const startFreshLightPage = () => {
      if (!isFirstPage) doc.addPage();
      isFirstPage = false;
      curY = TOP_MARGIN;
    };

    const makeCaptureOptions = (isFullDark: boolean) => ({
      scale: CAPTURE_SCALE,
      backgroundColor: isFullDark ? '#08182B' : '#FFFFFF',
      font: { cssText: fontCss },
      fetchFn: async (url: string): Promise<string | false> => {
        if (url.includes('artelhio_185841ef.png') && darkLogoUrl) {
          return darkLogoUrl;
        }
        return false;
      },
      filter: (node: Node) => {
        if (node instanceof HTMLElement && node.classList.contains('no-print')) {
          return false;
        }
        return true;
      },
      onCloneEachNode: (cloned: Node) => {
        if (!(cloned instanceof HTMLElement)) return;
        // Never allow overflow-x-auto wrappers to horizontally clip tables
        if (cloned.classList.contains('overflow-x-auto')) {
          cloned.style.overflowX = 'visible';
          cloned.style.overflowY = 'visible';
        }
      },
    });

    for (let i = 0; i < units.length; i++) {
      const unit = units[i];
      if (i % 4 === 0 || unit.kind !== 'block') {
        onProgress?.(`Renderizando ${unit.label} (${i + 1}/${units.length})...`);
        await yieldFrame();
      }

      const isFullDark = unit.kind === 'full-dark';
      let canvas: HTMLCanvasElement;
      let breakInfo: SafeBreakInfo = { safeBreaksPx: [], theadTopPx: 0, theadBottomPx: 0 };

      if (isFullDark) {
        const prevMinH = unit.el.style.minHeight;
        const prevRadius = unit.el.style.borderRadius;
        unit.el.style.minHeight = '1260px';
        unit.el.style.borderRadius = '0px';
        try {
          canvas = await domToCanvas(unit.el, makeCaptureOptions(true));
        } finally {
          unit.el.style.minHeight = prevMinH;
          unit.el.style.borderRadius = prevRadius;
        }
      } else if (unit.kind === 'sumario') {
        const prevRadius = unit.el.style.borderRadius;
        const prevBorder = unit.el.style.border;
        const prevShadow = unit.el.style.boxShadow;
        const prevPad = unit.el.style.padding;
        unit.el.style.borderRadius = '0px';
        unit.el.style.border = 'none';
        unit.el.style.boxShadow = 'none';
        unit.el.style.padding = '8px';
        try {
          breakInfo = extractSafeBreakInfo(unit.el);
          canvas = await domToCanvas(unit.el, makeCaptureOptions(false));
        } finally {
          unit.el.style.borderRadius = prevRadius;
          unit.el.style.border = prevBorder;
          unit.el.style.boxShadow = prevShadow;
          unit.el.style.padding = prevPad;
        }
      } else {
        breakInfo = extractSafeBreakInfo(unit.el);
        canvas = await domToCanvas(unit.el, makeCaptureOptions(false));
      }

      if (canvas.width === 0 || canvas.height === 0) continue;

      // Full-bleed dark cover & institutional final page
      if (isFullDark) {
        if (!isFirstPage) doc.addPage();
        isFirstPage = false;
        const pageIdx = doc.getNumberOfPages();
        darkPageIndices.add(pageIdx);

        doc.setFillColor(8, 24, 43);
        doc.rect(0, 0, A4_W, A4_H, 'F');

        const imgRatio = canvas.width / canvas.height;
        let drawW = A4_W;
        let drawH = drawW / imgRatio;
        if (drawH > A4_H) {
          drawH = A4_H;
          drawW = drawH * imgRatio;
        }
        const x = (A4_W - drawW) / 2;
        const y = (A4_H - drawH) / 2;
        doc.addImage(canvas.toDataURL('image/jpeg', 0.94), 'JPEG', x, y, drawW, drawH);
        continue;
      }

      const baseRefPx =
        unit.kind === 'chapter-start' || unit.kind === 'sumario' || unit.kind === 'sim'
          ? referenceFullPx
          : referenceSheetInnerPx;
      const expectedCanvasW = baseRefPx * CAPTURE_SCALE;
      const drawW = Math.min(CONTENT_W, (canvas.width / expectedCanvasW) * CONTENT_W);
      const mmPerPx = drawW / canvas.width;
      const totalMmH = canvas.height * mmPerPx;

      // Chapter banner or Sumário always opens cleanly on a fresh page
      if (unit.kind === 'chapter-start' || unit.kind === 'sumario') {
        startFreshLightPage();
      }

      // WhatsApp Simulation Card (Cap 24): always keep 100% intact on a single A4 page
      if (unit.kind === 'sim') {
        if (totalMmH <= MAX_BODY_H) {
          if (curY + totalMmH > A4_H - BOTTOM_MARGIN) {
            startFreshLightPage();
          }
          doc.addImage(
            canvas.toDataURL('image/jpeg', 0.93),
            'JPEG',
            MARGIN_X,
            curY,
            drawW,
            totalMmH
          );
          curY += totalMmH + 4;
        } else {
          // Gently scale to fit 1 intact page without ever slicing a chat bubble
          if (curY > TOP_MARGIN + 2) startFreshLightPage();
          const fitH = MAX_BODY_H;
          const fitW = fitH * (canvas.width / canvas.height);
          const fitX = MARGIN_X + (CONTENT_W - fitW) / 2;
          doc.addImage(
            canvas.toDataURL('image/jpeg', 0.93),
            'JPEG',
            fitX,
            curY,
            fitW,
            fitH
          );
          curY = A4_H;
        }
        continue;
      }

      // Keep Sumário cleanly on Page 2 if <= 280mm (scale gently if within ~6% of 264mm)
      if (unit.kind === 'sumario' && totalMmH > MAX_BODY_H && totalMmH <= MAX_BODY_H * 1.12) {
        const fitH = MAX_BODY_H;
        const fitW = fitH * (canvas.width / canvas.height);
        const fitX = MARGIN_X + (CONTENT_W - fitW) / 2;
        doc.addImage(canvas.toDataURL('image/jpeg', 0.93), 'JPEG', fitX, curY, fitW, fitH);
        curY += fitH + 4;
        continue;
      }

      // Avoid orphaned section headings near bottom of page
      if (unit.isHeading && curY + totalMmH + 34 > A4_H - BOTTOM_MARGIN) {
        startFreshLightPage();
      }

      // Fits cleanly within 1 page
      if (totalMmH <= MAX_BODY_H) {
        if (curY + totalMmH > A4_H - BOTTOM_MARGIN) {
          startFreshLightPage();
        }
        doc.addImage(
          canvas.toDataURL('image/jpeg', 0.93),
          'JPEG',
          MARGIN_X,
          curY,
          drawW,
          totalMmH
        );
        curY += totalMmH + 3.5;
        continue;
      }

      // Oversized block (large table or multi-row card grid): split at exact DOM row boundaries!
      let offsetPx = 0;
      const { safeBreaksPx, theadTopPx, theadBottomPx } = breakInfo;
      const repeatHeaderPx = theadBottomPx > theadTopPx ? theadBottomPx - theadTopPx : 0;

      while (offsetPx < canvas.height - 12) {
        const remainingMm = A4_H - BOTTOM_MARGIN - curY;
        if (remainingMm < 52) {
          startFreshLightPage();
        }
        const availMm = A4_H - BOTTOM_MARGIN - curY;
        const headerReservePx = offsetPx > theadBottomPx ? repeatHeaderPx : 0;
        const maxSlicePx = Math.max(40, Math.floor(availMm / mmPerPx) - headerReservePx);

        if (offsetPx + maxSlicePx >= canvas.height) {
          const sliceH = canvas.height - offsetPx;
          if (sliceH <= 12) break;
          const { dataUrl, totalSlicePx } = sliceCanvasToJpegDataUrl(
            canvas,
            offsetPx,
            sliceH,
            theadTopPx,
            theadBottomPx
          );
          const sliceMm = totalSlicePx * mmPerPx;
          doc.addImage(dataUrl, 'JPEG', MARGIN_X, curY, drawW, sliceMm);
          curY += sliceMm + 3.5;
          break;
        } else {
          // Pick the highest DOM-exact row/gap boundary <= offsetPx + maxSlicePx
          const limitY = offsetPx + maxSlicePx;
          let splitY = -1;
          for (let k = safeBreaksPx.length - 1; k >= 0; k--) {
            const candidate = safeBreaksPx[k];
            if (candidate > offsetPx + 30 && candidate <= limitY) {
              splitY = candidate;
              break;
            }
          }

          // If current remaining page space cannot even fit the first row before splitY, move to fresh page first
          if (splitY === -1 && curY > TOP_MARGIN + 2) {
            startFreshLightPage();
            continue;
          }

          if (splitY === -1) {
            splitY = findCleanSplitY(canvas, offsetPx + Math.floor(maxSlicePx * 0.4), limitY);
          }

          const sliceH = Math.max(24, splitY - offsetPx);
          const { dataUrl, totalSlicePx } = sliceCanvasToJpegDataUrl(
            canvas,
            offsetPx,
            sliceH,
            theadTopPx,
            theadBottomPx
          );
          const sliceMm = totalSlicePx * mmPerPx;
          doc.addImage(dataUrl, 'JPEG', MARGIN_X, curY, drawW, sliceMm);
          offsetPx += sliceH;
          if (offsetPx < canvas.height - 12) {
            startFreshLightPage();
          } else {
            curY += sliceMm + 3.5;
          }
        }
      }
    }

    // Stamp running header (with real light-mode Dr. Artelho logo PNG) & institutional footer on all light pages
    onProgress?.('Aplicando logomarca e numeração final...');
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      if (darkPageIndices.has(p)) continue;
      doc.setPage(p);

      // Running Header with real light-mode logo (1920x1000 ratio = 1.92:1 -> 21.12mm x 11mm)
      if (lightLogoUrl) {
        doc.addImage(lightLogoUrl, 'PNG', MARGIN_X, 4.3, 21.12, 11);
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(71, 94, 120);
      doc.text(
        'Manual de Excelência no Atendimento · Centro Clínico VivStar – Rio Verde/GO',
        A4_W - MARGIN_X,
        11.2,
        { align: 'right' }
      );
      doc.setDrawColor(220, 228, 238);
      doc.setLineWidth(0.25);
      doc.line(MARGIN_X, 16.4, A4_W - MARGIN_X, 16.4);

      // Institutional Footer
      doc.line(MARGIN_X, A4_H - 11.5, A4_W - MARGIN_X, A4_H - 11.5);
      doc.setFontSize(7);
      doc.text(
        `Dr. Artelho Guimarães — Neurologista · ${config.crmRqe} · Skale Marketing`,
        MARGIN_X,
        A4_H - 7.3
      );
      doc.text(
        `Uso interno e confidencial · Pág. ${p.toString().padStart(2, '0')} de ${totalPages}`,
        A4_W - MARGIN_X,
        A4_H - 7.3,
        { align: 'right' }
      );
    }

    const blob = doc.output('blob');
    const blobUrl = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    return { blobUrl, filename, pageCount: totalPages };
  } finally {
    rootElement.style.width = prevWidth;
    rootElement.style.minWidth = prevMinWidth;
  }
}
