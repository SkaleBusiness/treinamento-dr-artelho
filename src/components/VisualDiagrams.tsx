import React from 'react';
import { AlertTriangle, ArrowRight, PhoneCall } from 'lucide-react';

export const FirstContactFlowchart: React.FC = () => {
  const steps = [
    { num: '01', label: 'Recebimento do contato', note: 'Meta: até 5 min' },
    { num: '02', label: 'Apresentação', note: 'Nome + equipe Dr. Artelho' },
    { num: '03', label: 'Acolhimento', note: 'Saudação cordial' },
    { num: '04', label: 'Áudio humanizado', note: '15–25s na sequência' },
    { num: '05', label: 'Identificação da necessidade', note: 'Para você ou familiar?' },
    { num: '06', label: 'Escuta ativa', note: 'Sem interromper nem diagnosticar' },
    { num: '07', label: 'Geração de valor', note: 'Atendimento individualizado' },
    { num: '08', label: 'Apresentação da consulta', note: 'Valor + cartão + reembolso' },
    { num: '09', label: 'Tratamento de objeções', note: 'Ética sem pressão' },
    { num: '10', label: 'Oferta de horários', note: '2 opções concretas' },
    { num: '11', label: 'Agendamento', note: 'Registro completo' },
    { num: '12', label: 'Confirmação', note: 'Data, hora, VivStar + D-1' },
    { num: '13', label: 'Agradecimento', note: 'Encerramento caloroso' },
  ];

  return (
    <div className="avoid-break rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-5">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#DCE4EE]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
            Fluxograma Operacional · Capítulo 5
          </p>
          <h4 className="text-base font-semibold text-[#08182B] mt-0.5">
            Jornada Completa do Primeiro Atendimento (13 Etapas)
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((step, idx) => (
          <div
            key={step.num}
            className="relative flex flex-col justify-between rounded-md border border-[#DCE4EE] bg-white p-3"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono-tabular text-xs font-semibold text-[#286B95]">
                {step.num}
              </span>
              {idx < steps.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#8DA3B8]" aria-hidden="true" />
              )}
            </div>
            <p className="text-xs font-semibold text-[#08182B] leading-snug">{step.label}</p>
            <p className="text-[11px] text-[#475E78] mt-1">{step.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const UrgencyAlertBox: React.FC = () => {
  const redFlags = [
    'Suspeita de AVC agudo (assimetria facial, perda súbita de força em braço ou perna)',
    'Alteração repentina da fala ou dificuldade súbita para compreender palavras',
    'Convulsão prolongada ou crises repetidas sem recuperação da consciência',
    'Dor de cabeça súbita, explosiva e muito intensa (início abrupto fora do habitual)',
  ];

  return (
    <div className="avoid-break rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="text-sm font-bold text-[#7F1D1D]">
              Protocolo Obrigatório de Sinais de Urgência Neurológica
            </h4>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991B1B]">
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              Acionar SAMU 192 ou Pronto-Socorro Imediato
            </span>
          </div>
          <p className="text-xs text-[#7F1D1D] leading-relaxed">
            A segurança e a vida do paciente prevalecem sobre qualquer objetivo comercial. Ao identificar qualquer um dos sinais abaixo, <strong>interrompa imediatamente o fluxo de agendamento eletivo</strong> e oriente busca emergencial:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#7F1D1D]">
            {redFlags.map((flag) => (
              <li key={flag} className="flex items-start gap-2">
                <span aria-hidden="true">•</span>
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const InsuranceDecisionDiagram: React.FC = () => {
  return (
    <div className="avoid-break rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
        Diagrama de Tomada de Decisão · Capítulo 8
      </p>
      <h4 className="text-base font-semibold text-[#08182B] mt-0.5 mb-4">
        Árvore de Condução para Objeção de Convênio (Unimed e Outros)
      </h4>

      <div className="space-y-3 text-xs">
        <div className="rounded-md bg-[#08182B] text-white p-3.5">
          <p className="font-semibold">Ponto de Partida: Paciente pergunta "Vocês atendem Unimed / convênio?"</p>
          <p className="text-[#CDE2F5] mt-1">
            Ação imediata: Informar que é exclusivamente particular + citar nota fiscal para reembolso (se previsto no plano) + perguntar para quem e qual a necessidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-md border border-[#286B95]/30 bg-white p-3.5">
            <p className="font-semibold text-[#1F5678]">Caminho A · Plano com Reembolso</p>
            <p className="text-[#475E78] mt-1.5 leading-relaxed">
              Confirmar emissão de documentação necessária, investigar necessidade clínica, gerar valor individualizado e ofertar horários.
            </p>
            <p className="mt-2 font-semibold text-[#08182B]">Oportunidade: Alta</p>
          </div>

          <div className="rounded-md border border-[#286B95]/30 bg-white p-3.5">
            <p className="font-semibold text-[#1F5678]">Caminho B · Sem Reembolso, mas Aberto a Avaliar</p>
            <p className="text-[#475E78] mt-1.5 leading-relaxed">
              Não insistir no reembolso. Apresentar pagamento por cartão, destacar agilidade e atuação em distúrbios do movimento.
            </p>
            <p className="mt-2 font-semibold text-[#08182B]">Oportunidade: Moderada / Cadência</p>
          </div>

          <div className="rounded-md border border-[#DCE4EE] bg-white p-3.5">
            <p className="font-semibold text-[#475E78]">Caminho C · Só Pode Pelo Convênio</p>
            <p className="text-[#475E78] mt-1.5 leading-relaxed">
              Respeitar imediatamente sem pressão. Agradecer o contato, deixar portas abertas e convidar para o Instagram do Dr. Artelho.
            </p>
            <p className="mt-2 font-semibold text-[#475E78]">Ação: Encerramento ético</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CommercialFunnelDiagram: React.FC = () => {
  const stages = [
    {
      stage: '1. Entrada e Triagem',
      tags: 'Novo contato · Instagram / Google / Facebook / Tráfego pago / Indicação',
      rule: 'Responder em até 5 min com texto + áudio e salvar contato sem dados clínicos no nome.',
    },
    {
      stage: '2. Descoberta e Valor',
      tags: 'Em atendimento · Consulta apresentada',
      rule: 'Entender para quem é a consulta, gerar valor do atendimento individualizado antes de preço.',
    },
    {
      stage: '3. Tratamento e Cadência',
      tags: 'Aguardando resposta · Objeção de convênio · Objeção de valor',
      rule: 'Executar fluxos personalizados D1–D7; interromper se responder, agendar ou recusar.',
    },
    {
      stage: '4. Fechamento e Agenda',
      tags: 'Aguardando confirmação · Consulta agendada · Consulta confirmada · Reagendamento',
      rule: 'Ofertar duas opções reais, confirmar endereço VivStar e executar dupla checagem D-1.',
    },
    {
      stage: '5. Relacionamento Contínuo',
      tags: 'Paciente ativo · Retorno · Paciente inativo · Atendimento encerrado',
      rule: 'Acompanhamento pós-consulta, retornos médicos e nutrição respeitosa.',
    },
  ];

  return (
    <div className="avoid-break rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
        Arquitetura de CRM · Capítulo 14
      </p>
      <h4 className="text-base font-semibold text-[#08182B] mt-0.5 mb-4">
        Funil Comercial e Movimentação de Etiquetas
      </h4>

      <div className="space-y-2.5">
        {stages.map((item, i) => (
          <div
            key={item.stage}
            className="rounded-md border border-[#DCE4EE] bg-white p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
            style={{ marginLeft: `${i * 8}px` }}
          >
            <div>
              <p className="text-xs font-bold text-[#08182B]">{item.stage}</p>
              <p className="text-[11px] text-[#1F5678] font-medium mt-0.5">{item.tags}</p>
            </div>
            <p className="text-xs text-[#475E78] md:max-w-md">{item.rule}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ActivePatientRoutingDiagram: React.FC = () => {
  return (
    <div className="avoid-break rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
        Fluxo de Encaminhamento · Capítulo 17
      </p>
      <h4 className="text-base font-semibold text-[#08182B] mt-0.5 mb-4">
        Separação Entre Demandas Administrativas e Demandas Clínicas
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-md border border-[#DCE4EE] bg-white p-4">
          <p className="font-bold text-[#1F5678]">Via Administrativa (Secretária Resolve)</p>
          <ul className="mt-2 space-y-1 text-[#475E78]">
            <li>• Agendamento e remarcação de retorno</li>
            <li>• Confirmação de horários e localização</li>
            <li>• Emissão de recibo/nota fiscal</li>
            <li>• Orientações logísticas da consulta</li>
          </ul>
        </div>

        <div className="rounded-md border border-[#286B95]/40 bg-white p-4">
          <p className="font-bold text-[#08182B]">Via Protocolo Médico (Encaminhar)</p>
          <ul className="mt-2 space-y-1 text-[#475E78]">
            <li>• Envio de exames e laudos</li>
            <li>• Renovação de receita / documentos</li>
            <li>• Dúvidas sobre posologia ou remédios</li>
            <li>• Pedido de contato com o Dr. Artelho</li>
          </ul>
        </div>

        <div className="rounded-md border border-[#B91C1C]/30 bg-[#FEF2F2] p-4">
          <p className="font-bold text-[#991B1B]">Via Urgência (Ação Imediata)</p>
          <ul className="mt-2 space-y-1 text-[#7F1D1D]">
            <li>• Efeito adverso agudo grave</li>
            <li>• Perda súbita de força ou fala</li>
            <li>• Convulsão prolongada</li>
            <li>• Sinalizar médico + orientar PS / SAMU 192</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
