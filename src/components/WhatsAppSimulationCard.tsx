import React from 'react';
import { Mic } from 'lucide-react';
import { ClinicConfig, SimulationCase } from '../types/manual';
import { interpolateScript } from '../data/clinicDefaults';

interface WhatsAppSimulationCardProps {
  sim: SimulationCase;
  config: ClinicConfig;
}

export const WhatsAppSimulationCard: React.FC<WhatsAppSimulationCardProps> = ({
  sim,
  config,
}) => {
  return (
    <article className="avoid-break rounded-xl border border-[#DCE4EE] bg-white overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-[#F4F8FC] border-b border-[#DCE4EE] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#1F5678]">
            {sim.origin} · Desfecho: <strong className="text-[#08182B]">{sim.outcome}</strong>
          </p>
          <h4 className="text-base font-bold text-[#08182B] mt-0.5">{sim.title}</h4>
        </div>
      </div>

      {/* Body split: Strategy Metadata + WhatsApp Thread */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left: Structured Strategic Breakdown */}
        <div className="md:col-span-6 p-5 border-b md:border-b-0 md:border-r border-[#DCE4EE] space-y-3 text-xs">
          <div>
            <p className="font-semibold text-[#1F5678] uppercase tracking-wider text-[11px]">
              Contexto e Necessidade
            </p>
            <p className="text-[#1A314D] mt-1 leading-relaxed">{sim.context}</p>
            <p className="text-[#475E78] mt-1">
              <strong>Necessidade:</strong> {sim.patientNeed}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EBF1F7]">
            <div>
              <p className="font-semibold text-[#08182B]">Resposta Inicial</p>
              <p className="text-[#475E78] mt-0.5">{sim.initialResponse}</p>
            </div>
            <div>
              <p className="font-semibold text-[#08182B]">Geração de Valor</p>
              <p className="text-[#475E78] mt-0.5">{sim.valueGeneration}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-[#EBF1F7]">
            <p className="font-semibold text-[#08182B]">Roteiro de Áudio Aplicado</p>
            <p className="text-[#1A314D] italic mt-0.5">
              "{interpolateScript(sim.audioScript, config)}"
            </p>
          </div>

          <div className="pt-2 border-t border-[#EBF1F7]">
            <p className="font-semibold text-[#08182B]">Perguntas Consultivas</p>
            <ul className="mt-1 space-y-0.5 text-[#475E78]">
              {sim.consultativeQuestions.map((q) => (
                <li key={q}>• {q}</li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EBF1F7]">
            <div>
              <p className="font-semibold text-[#08182B]">Objeção</p>
              <p className="text-[#475E78] mt-0.5">{sim.objection}</p>
            </div>
            <div>
              <p className="font-semibold text-[#08182B]">Contorno</p>
              <p className="text-[#475E78] mt-0.5">{sim.objectionHandling}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EBF1F7]">
            <div>
              <p className="font-semibold text-[#08182B]">Próximo Passo</p>
              <p className="text-[#475E78] mt-0.5">{sim.nextStep}</p>
            </div>
            <div>
              <p className="font-semibold text-[#08182B]">Encerramento</p>
              <p className="text-[#475E78] mt-0.5">{sim.closing}</p>
            </div>
          </div>

          <div className="rounded-md bg-[#F4F8FC] border border-[#DCE4EE] p-3">
            <p className="font-semibold text-[#08182B]">Explicação da Estratégia</p>
            <p className="text-[#1A314D] mt-1 leading-relaxed">{sim.strategyExplanation}</p>
          </div>
        </div>

        {/* Right: Visual WhatsApp Simulation */}
        <div className="md:col-span-6 bg-[#ECE5DD]/55 p-4 flex flex-col justify-between">
          <div>
            <div className="rounded-t-lg bg-[#075E54] text-white px-3.5 py-2.5 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold">Consultório Dr. Artelho Guimarães</p>
                <p className="text-[11px] text-white/80">Atendimento WhatsApp · Simulação</p>
              </div>
              <span className="font-mono-tabular text-[11px] text-white/80">#{sim.id.toString().padStart(2, '0')}</span>
            </div>

            <div className="bg-[#EFEAE2] border-x border-b border-[#D5CEC4] rounded-b-lg p-3.5 space-y-2.5">
              {sim.thread.map((msg, idx) => {
                if (msg.sender === 'sistema') {
                  return (
                    <div key={idx} className="text-center py-1">
                      <span className="inline-block text-[11px] font-medium text-[#475E78] bg-white/80 px-3 py-1 rounded">
                        {msg.time} · {msg.text}
                      </span>
                    </div>
                  );
                }

                const isSecretary = msg.sender === 'secretaria';
                return (
                  <div
                    key={idx}
                    className={`flex ${isSecretary ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-lg px-3 py-2 text-xs leading-relaxed shadow-xs ${
                        isSecretary
                          ? 'bg-[#D9FDD3] text-[#111B21]'
                          : 'bg-white text-[#111B21]'
                      }`}
                    >
                      <p className="text-[10px] font-semibold text-[#1F5678] mb-0.5">
                        {isSecretary ? 'Equipe Dr. Artelho' : 'Paciente / Familiar'}
                      </p>

                      {msg.type === 'audio' ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 py-1 px-2 rounded bg-black/5">
                            <Mic className="w-3.5 h-3.5 text-[#1F5678] shrink-0" />
                            <div className="h-1 flex-1 bg-[#286B95]/30 rounded-full" />
                            <span className="font-mono-tabular text-[10px] text-[#475E78]">
                              {msg.duration || '0:20'}
                            </span>
                          </div>
                          <p className="italic text-[#1A314D]">
                            "{interpolateScript(msg.text, config)}"
                          </p>
                        </div>
                      ) : (
                        <p className="whitespace-pre-line">
                          {interpolateScript(msg.text, config)}
                        </p>
                      )}

                      <p className="text-[10px] text-[#667781] text-right mt-1 font-mono-tabular">
                        {msg.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
