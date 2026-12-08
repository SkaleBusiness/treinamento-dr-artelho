import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import { ClinicConfig } from '../types/manual';
import { DEFAULT_CLINIC_CONFIG } from '../data/clinicDefaults';

interface ClinicConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ClinicConfig;
  onChange: (updated: ClinicConfig) => void;
}

export const ClinicConfigModal: React.FC<ClinicConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onChange,
}) => {
  if (!isOpen) return null;

  const updateField = (field: keyof ClinicConfig, value: string) => {
    onChange({ ...config, [field]: value });
  };

  const fields: { key: keyof ClinicConfig; label: string; hint: string }[] = [
    {
      key: 'secretariaNome',
      label: 'Nome da secretária',
      hint: 'Substitui [nome da secretária] nos scripts e roteiros de áudio.',
    },
    {
      key: 'valorConsulta',
      label: 'Valor da consulta particular (R$)',
      hint: 'Substitui [valor] após confirmação da clínica (ex.: 600,00).',
    },
    {
      key: 'condicoesParcelamento',
      label: 'Condições de cartão / parcelamento',
      hint: 'Informe exatamente as regras aprovadas pela clínica.',
    },
    {
      key: 'politicaRetorno',
      label: 'Política de retorno',
      hint: 'Prazo e critérios confirmados pelo consultório.',
    },
    {
      key: 'horariosAtendimento',
      label: 'Horários de funcionamento',
      hint: 'Usado nas mensagens automáticas de ausência.',
    },
    {
      key: 'enderecoClinica',
      label: 'Endereço completo (Centro Clínico VivStar)',
      hint: 'Rio Verde – GO, sala/andar confirmados.',
    },
    {
      key: 'telefoneClinica',
      label: 'Telefone / WhatsApp oficial',
      hint: 'Telefone de contato da recepção.',
    },
    {
      key: 'crmRqe',
      label: 'CRM / RQE do Dr. Artelho Guimarães',
      hint: 'Para constar no rodapé institucional e guia impresso.',
    },
    {
      key: 'linkInstagram',
      label: 'Link do Instagram',
      hint: 'Perfil profissional para convites e Dia 7 da cadência.',
    },
    {
      key: 'linkGoogleAvaliacao',
      label: 'Link de avaliação no Google',
      hint: 'Usado no pós-consulta ético.',
    },
  ];

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#08182B]/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clinic-config-title"
    >
      <div className="bg-white border border-[#DCE4EE] rounded-xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-6 py-4 bg-[#08182B] text-white flex items-center justify-between gap-4">
          <div>
            <h2 id="clinic-config-title" className="text-lg font-semibold font-sans">
              Campos Editáveis da Clínica
            </h2>
            <p className="text-xs text-[#B9CDE0] mt-0.5">
              Preencha apenas dados oficialmente confirmados pelo Dr. Artelho e pela gestão. As alterações atualizam todo o manual e o PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar configurações"
            className="p-2 rounded hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map((f) => (
            <label key={f.key} className="block space-y-1.5">
              <span className="block text-xs font-semibold text-[#08182B]">{f.label}</span>
              <input
                type="text"
                value={config[f.key]}
                onChange={(e) => updateField(f.key, e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 text-xs text-[#0F2540] focus:outline-none focus:border-[#286B95]"
              />
              <span className="block text-[11px] text-[#475E78]">{f.hint}</span>
            </label>
          ))}
        </div>

        <div className="px-6 py-3.5 bg-[#F4F8FC] border-t border-[#DCE4EE] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_CLINIC_CONFIG)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#475E78] hover:text-[#08182B] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar campos padrão</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-[#08182B] hover:bg-[#1F5678] rounded-md transition-colors cursor-pointer"
          >
            Salvar e aplicar
          </button>
        </div>
      </div>
    </div>
  );
};
