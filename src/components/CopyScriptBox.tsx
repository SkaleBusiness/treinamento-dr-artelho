import React, { useState } from 'react';
import { Check, Copy, Mic } from 'lucide-react';
import { ClinicConfig } from '../types/manual';
import { interpolateScript } from '../data/clinicDefaults';

interface CopyScriptBoxProps {
  label: string;
  text: string;
  config: ClinicConfig;
  isAudio?: boolean;
  meta?: string;
}

export const CopyScriptBox: React.FC<CopyScriptBoxProps> = ({
  label,
  text,
  config,
  isAudio = false,
  meta,
}) => {
  const [copied, setCopied] = useState(false);
  const rendered = interpolateScript(text, config);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rendered);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="avoid-break rounded-lg border border-[#DCE4EE] bg-white overflow-hidden">
      <div className="flex items-start justify-between gap-3 px-4 py-2.5 bg-[#F4F8FC] border-b border-[#DCE4EE]">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0 leading-snug">
          {isAudio && (
            <Mic className="w-3.5 h-3.5 text-[#1F5678] shrink-0 translate-y-[1px]" aria-hidden="true" />
          )}
          <span className="text-xs font-semibold text-[#0F2540]">{label}</span>
          {meta && (
            <span className="text-xs text-[#475E78]">
              · {meta}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#1F5678] hover:text-[#08182B] bg-white border border-[#DCE4EE] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      </div>
      <div className="p-4 text-sm leading-relaxed text-[#1A314D] whitespace-pre-line font-normal">
        {rendered}
      </div>
    </div>
  );
};
