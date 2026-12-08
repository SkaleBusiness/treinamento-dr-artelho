import React from 'react';

export type AppSection = 'manual' | 'scripts' | 'simulations' | 'operations' | 'assessment';

interface TopBarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  onExportPdf: () => void;
  isExportingPdf?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onSelectSection,
  onExportPdf,
  isExportingPdf = false,
}) => {
  const navItems: { id: AppSection; label: string }[] = [
    { id: 'manual', label: 'Manual A4' },
    { id: 'scripts', label: 'Scripts' },
    { id: 'simulations', label: 'Simulações' },
    { id: 'operations', label: 'Indicadores' },
    { id: 'assessment', label: 'Avaliação' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE4EE]">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectSection('manual')}
          className="text-left font-display text-lg font-semibold tracking-tight text-[#08182B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#286B95] rounded"
        >
          Dr. Artelho Guimarães
        </button>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475E78]"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-[#08182B] border-[#286B95]'
                    : 'border-transparent hover:text-[#08182B] hover:border-[#B9CDE0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            disabled={isExportingPdf}
            onClick={onExportPdf}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#08182B] hover:bg-[#1F5678] disabled:opacity-70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286B95]"
          >
            {isExportingPdf ? 'Gerando PDF...' : 'Exportar PDF A4'}
          </button>
        </div>
      </div>
    </header>
  );
};
