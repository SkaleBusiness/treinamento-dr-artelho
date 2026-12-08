/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Download, Loader2, Menu, SlidersHorizontal, X } from 'lucide-react';
import { CHAPTERS_META, DEFAULT_CLINIC_CONFIG } from './data/clinicDefaults';
import { ClinicConfig } from './types/manual';
import { AppSection, TopBar } from './components/TopBar';
import { ManualDocumentView } from './components/ManualDocumentView';
import { InteractiveToolsView } from './components/InteractiveToolsView';
import { ClinicConfigModal } from './components/ClinicConfigModal';
import { ExportedDomPdfResult, exportManualDomToPdf } from './utils/exportDomToPdf';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('manual');
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeChapterSlug, setActiveChapterSlug] = useState<string>('capa');

  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState('');
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [pdfReady, setPdfReady] = useState<ExportedDomPdfResult | null>(null);

  const [clinicConfig, setClinicConfig] = useState<ClinicConfig>(() => {
    try {
      const saved = localStorage.getItem('artelho_clinic_config');
      return saved ? { ...DEFAULT_CLINIC_CONFIG, ...JSON.parse(saved) } : DEFAULT_CLINIC_CONFIG;
    } catch {
      return DEFAULT_CLINIC_CONFIG;
    }
  });

  const handleUpdateConfig = (updated: ClinicConfig) => {
    setClinicConfig(updated);
    localStorage.setItem('artelho_clinic_config', JSON.stringify(updated));
  };

  const handleJumpToChapter = (slug: string) => {
    setActiveChapterSlug(slug);
    setIsMobileSidebarOpen(false);
    if (activeSection !== 'manual') {
      setActiveSection('manual');
      window.setTimeout(() => {
        const el = document.getElementById(slug);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return;
    }
    const el = document.getElementById(slug);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfError(null);
    if (pdfReady?.blobUrl) {
      URL.revokeObjectURL(pdfReady.blobUrl);
      setPdfReady(null);
    }
    try {
      if (activeSection !== 'manual') {
        setActiveSection('manual');
        await new Promise((r) => window.setTimeout(r, 400));
      }
      const rootEl = document.getElementById('manual-pdf-root');
      if (!rootEl) {
        throw new Error('Conteúdo do manual não encontrado para exportação.');
      }
      const result = await exportManualDomToPdf(rootEl, clinicConfig, (label) =>
        setPdfProgress(label)
      );
      setPdfReady(result);
    } catch (err) {
      setPdfError(
        err instanceof Error
          ? err.message
          : 'Não foi possível gerar o PDF. Tente novamente.'
      );
    } finally {
      setIsExportingPdf(false);
      setPdfProgress('');
    }
  };

  useEffect(() => {
    if (activeSection !== 'manual') return;
    const handleScroll = () => {
      const ids = ['capa', 'sumario', ...CHAPTERS_META.map((c) => c.slug), 'mensagem-final'];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveChapterSlug(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0F2540]">
      <TopBar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onExportPdf={handleExportPdf}
        isExportingPdf={isExportingPdf}
      />

      {/* Secondary Operational Toolbar */}
      <div className="no-print border-b border-[#DCE4EE] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 text-[#475E78]">
            {activeSection === 'manual' && (
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#DCE4EE] text-[#08182B] font-medium cursor-pointer"
              >
                {isMobileSidebarOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
                <span>Capítulos</span>
              </button>
            )}
            <span>
              Centro Clínico VivStar · Rio Verde – GO · Desenvolvido por{' '}
              <strong className="text-[#08182B]">Skale Marketing</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex md:hidden items-center gap-1.5 overflow-x-auto">
              {(
                [
                  { id: 'manual', label: 'Manual' },
                  { id: 'scripts', label: 'Scripts' },
                  { id: 'simulations', label: 'Casos' },
                  { id: 'operations', label: 'KPIs' },
                  { id: 'assessment', label: 'Prova' },
                ] as { id: AppSection; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#08182B] text-white'
                      : 'bg-[#F4F8FC] text-[#475E78]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleJumpToChapter('cap-29')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1F5678] hover:text-[#08182B] bg-[#F4F8FC] border border-[#DCE4EE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Guia Rápido (Cap. 29)</span>
            </button>

            <button
              type="button"
              onClick={() => setIsConfigOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#08182B] hover:bg-[#F4F8FC] border border-[#DCE4EE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#1F5678]" />
              <span>Campos da Clínica</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-6">
        {activeSection === 'manual' ? (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <aside
              aria-label="Índice de capítulos"
              className={`no-print ${
                isMobileSidebarOpen ? 'block' : 'hidden'
              } lg:block w-full lg:w-72 shrink-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto rounded-xl border border-[#DCE4EE] bg-white p-4`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1F5678] px-2 pb-2 border-b border-[#DCE4EE]">
                Estrutura do Manual
              </p>
              <nav className="mt-2 space-y-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleJumpToChapter('capa')}
                  className={`w-full text-left px-2.5 py-1.5 rounded transition-colors cursor-pointer ${
                    activeChapterSlug === 'capa'
                      ? 'bg-[#08182B] text-white font-semibold'
                      : 'text-[#475E78] hover:bg-[#F4F8FC] hover:text-[#08182B]'
                  }`}
                >
                  Capa Institucional
                </button>
                <button
                  type="button"
                  onClick={() => handleJumpToChapter('sumario')}
                  className={`w-full text-left px-2.5 py-1.5 rounded transition-colors cursor-pointer ${
                    activeChapterSlug === 'sumario'
                      ? 'bg-[#08182B] text-white font-semibold'
                      : 'text-[#475E78] hover:bg-[#F4F8FC] hover:text-[#08182B]'
                  }`}
                >
                  Contextualização e Sumário
                </button>
                {CHAPTERS_META.map((ch) => {
                  const isActive = activeChapterSlug === ch.slug;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleJumpToChapter(ch.slug)}
                      className={`w-full text-left px-2.5 py-1.5 rounded transition-colors cursor-pointer flex items-baseline gap-2 ${
                        isActive
                          ? 'bg-[#08182B] text-white font-semibold'
                          : 'text-[#475E78] hover:bg-[#F4F8FC] hover:text-[#08182B]'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular text-[11px] shrink-0 ${
                          isActive ? 'text-[#7DD3FC]' : 'text-[#286B95]'
                        }`}
                      >
                        {ch.id.toString().padStart(2, '0')}
                      </span>
                      <span className="truncate">{ch.title}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleJumpToChapter('mensagem-final')}
                  className={`w-full text-left px-2.5 py-1.5 rounded transition-colors cursor-pointer ${
                    activeChapterSlug === 'mensagem-final'
                      ? 'bg-[#08182B] text-white font-semibold'
                      : 'text-[#475E78] hover:bg-[#F4F8FC] hover:text-[#08182B]'
                  }`}
                >
                  Mensagem Final
                </button>
              </nav>
            </aside>

            <main className="flex-1 min-w-0 w-full">
              <ManualDocumentView
                config={clinicConfig}
                onJumpToChapter={handleJumpToChapter}
              />
            </main>
          </div>
        ) : (
          <main className="w-full">
            <InteractiveToolsView section={activeSection} config={clinicConfig} />
          </main>
        )}
      </div>

      {/* PDF Progress / Ready Modal */}
      {(isExportingPdf || pdfReady || pdfError) && (
        <div
          className="no-print fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)] rounded-xl border border-[#DCE4EE] bg-white shadow-xl p-4"
          role="status"
        >
          {isExportingPdf && (
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-[#1F5678] animate-spin shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#08182B]">Gerando PDF A4 completo...</p>
                <p className="text-[11px] text-[#475E78] mt-0.5">
                  {pdfProgress || 'Preparando tipografia e diagramação...'}
                </p>
              </div>
            </div>
          )}

          {pdfReady && !isExportingPdf && (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#08182B]">
                      PDF A4 gerado ({pdfReady.pageCount} páginas)
                    </p>
                    <p className="text-[11px] text-[#475E78] mt-0.5">
                      O download iniciou automaticamente. Se o navegador bloqueou, use o botão abaixo:
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(pdfReady.blobUrl);
                    setPdfReady(null);
                  }}
                  aria-label="Fechar aviso"
                  className="text-[#647B93] hover:text-[#08182B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <a
                href={pdfReady.blobUrl}
                download={pdfReady.filename}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#08182B] hover:bg-[#1F5678] rounded-md transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Baixar Arquivo PDF</span>
              </a>
            </div>
          )}

          {pdfError && !isExportingPdf && (
            <div className="flex items-start justify-between gap-2 text-xs text-[#991B1B]">
              <div>
                <p className="font-bold">Erro ao gerar PDF</p>
                <p className="mt-0.5">{pdfError}</p>
              </div>
              <button
                type="button"
                onClick={() => setPdfError(null)}
                className="text-[#991B1B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      <ClinicConfigModal
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        config={clinicConfig}
        onChange={handleUpdateConfig}
      />
    </div>
  );
}
