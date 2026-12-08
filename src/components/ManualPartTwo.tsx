import React from 'react';
import { CH15_LOGISTICS_SCRIPTS, CH17_ACTIVE_PATIENT_GUIDES, CH20_DIFFICULT_PATIENTS, CH23_KPIS } from '../data/chapters11to23';
import { CH24_SIMULATIONS } from '../data/simulations';
import { CH25_SCRIPTS_LIBRARY, SCRIPT_CATEGORIES } from '../data/scriptsLibrary';
import { CH26_ERRORS, CH27_PROHIBITIONS, CH28_EXERCISES, CH28_IMPLEMENTATION_PLAN, CH28_QUIZ } from '../data/chapters26to29';
import { ClinicConfig } from '../types/manual';
import { BrandLogo } from './BrandLogo';
import { CopyScriptBox } from './CopyScriptBox';
import { ChapterBanner, PageFooter } from './ManualPartOne';
import { ActivePatientRoutingDiagram, UrgencyAlertBox } from './VisualDiagrams';
import { WhatsAppSimulationCard } from './WhatsAppSimulationCard';

interface PartTwoProps {
  config: ClinicConfig;
}

export const ManualPartTwo: React.FC<PartTwoProps> = ({ config }) => {
  return (
    <div className="space-y-8 mt-8">
      {/* CAPÍTULO 15 */}
      <section id="cap-15" className="space-y-6">
        <ChapterBanner
          number={15}
          part="Parte IV · Jornada do Paciente e Pós-Consulta"
          title="Agendamento e Confirmação de Consultas"
          subtitle="Protocolo completo do aceite do horário à chegada no Centro Clínico VivStar, confirmações D-1 e 9 situações logísticas."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CopyScriptBox
              label="Agendamento realizado"
              text={`Perfeito, [nome]!\n\nSua consulta com o Dr. Artelho está agendada.\n\nData: [data]\nHorário: [horário]\nLocal: Centro Clínico VivStar – Rio Verde/GO.\n[Endereço confirmado pela clínica]\n\nAgradecemos pela confiança e será um prazer receber você!`}
              config={config}
            />
            <CopyScriptBox
              label="Confirmação um dia antes (D-1)"
              text={`Olá, [nome]! Tudo bem?\n\nEstou passando para confirmar sua consulta com o Dr. Artelho amanhã, às [horário].\n\nPodemos confirmar sua presença?`}
              config={config}
            />
            <CopyScriptBox
              label="Paciente confirmou"
              text={`Perfeito, [nome]!\n\nSua consulta está confirmada. Agradecemos pelo retorno e estaremos te aguardando amanhã!`}
              config={config}
            />
            <CopyScriptBox
              label="Paciente não confirmou (Reforço)"
              text={`Oi, [nome]! Tudo bem?\n\nAinda não recebemos sua confirmação para a consulta com o Dr. Artelho.\n\nConsegue me confirmar se poderá comparecer? Assim conseguimos organizar seu atendimento da melhor forma.`}
              config={config}
            />
          </div>

          <CopyScriptBox
            label="Orientações antes da consulta"
            text={`Oi, [nome]!\n\nPara facilitar sua avaliação, caso possua exames anteriores, relatórios médicos ou uma lista dos medicamentos que utiliza, você pode trazê-los no dia da consulta.\n\nQualquer dúvida, estamos à disposição.`}
            config={config}
          />

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#08182B]">
              9 Situações Logísticas e de Agenda
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CH15_LOGISTICS_SCRIPTS.map((item) => (
                <CopyScriptBox
                  key={item.title}
                  label={item.title}
                  text={item.script}
                  config={config}
                />
              ))}
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 15" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 16 */}
      <section id="cap-16" className="space-y-6">
        <ChapterBanner
          number={16}
          part="Parte IV · Jornada do Paciente e Pós-Consulta"
          title="Recuperação de Cancelamentos e Faltas"
          subtitle="Como transformar cancelamentos e ausências em novas oportunidades reais de cuidado, sem cobranças constrangedoras ou culpa."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <p className="text-sm text-[#1A314D] leading-relaxed">
            Um cancelamento ou falta nunca deve ser tratado automaticamente como lead perdido.
            Imprevistos de saúde, transporte e família acontecem diariamente. O papel da secretária
            é acolher sem gerar culpa, verificar se está tudo bem e oferecer novos horários com
            facilidade. Jamais utilize cobranças constrangedoras, ameaças ou tom punitivo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <CopyScriptBox
              label="Cancelamento"
              text={`Entendi, [nome]. Obrigada por nos avisar!\n\nGostaria que eu verificasse uma nova data para você? Posso buscar um horário que fique mais confortável para sua rotina.`}
              config={config}
            />
            <CopyScriptBox
              label="Paciente não compareceu"
              text={`Oi, [nome]! Tudo bem?\n\nPercebemos que você não conseguiu comparecer à consulta de hoje e gostaríamos de saber se está tudo bem.\n\nCaso precise, posso verificar uma nova disponibilidade para seu atendimento.`}
              config={config}
            />
            <CopyScriptBox
              label="Deseja deixar para depois"
              text={`Claro, [nome], compreendo!\n\nVocê prefere que eu entre em contato novamente em algum período específico ou gostaria de nos procurar quando estiver disponível?`}
              config={config}
            />
          </div>

          <div className="rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-4 text-xs text-[#1A314D]">
            <strong>Lembrete de acompanhamento autorizado:</strong> Quando o paciente informar um
            período (ex.: "fala comigo dia 10 do mês que vem"), registre a data exata no CRM/agenda e
            cumpra o combinado pontualmente.
          </div>

          <PageFooter pageLabel="Capítulo 16" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 17 */}
      <section id="cap-17" className="space-y-6">
        <ChapterBanner
          number={17}
          part="Parte IV · Jornada do Paciente e Pós-Consulta"
          title="Atendimento de Pacientes que Já Realizam Acompanhamento"
          subtitle="Relacionamento contínuo com pacientes ativos, separação entre fluxo administrativo e médico e limites clínicos da secretária."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <ActivePatientRoutingDiagram />

          <CopyScriptBox
            label="Script Padrão — Solicitação de Orientação Médica"
            text={`Olá, [nome]! Tudo bem?\n\nVou encaminhar sua solicitação conforme nosso protocolo de atendimento para que possamos te orientar corretamente.\n\nAssim que tivermos um retorno, entraremos em contato.`}
            config={config}
          />

          <div className="rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-xs text-[#7F1D1D]">
            <strong>Limite Inegociável:</strong> A secretária não deve interpretar exames, alterar
            medicamentos, sugerir doses ou fornecer orientações clínicas por conta própria.
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#08182B]">
              Protocolo para os 11 Cenários de Pacientes Ativos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CH17_ACTIVE_PATIENT_GUIDES.map((g) => (
                <div key={g.demand} className="avoid-break space-y-1.5">
                  <CopyScriptBox
                    label={g.demand}
                    meta={g.protocol}
                    text={g.script}
                    config={config}
                  />
                </div>
              ))}
            </div>
          </div>

          <UrgencyAlertBox />

          <PageFooter pageLabel="Capítulo 17" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 18 */}
      <section id="cap-18" className="space-y-6">
        <ChapterBanner
          number={18}
          part="Parte IV · Jornada do Paciente e Pós-Consulta"
          title="Pós-Consulta e Experiência do Paciente"
          subtitle="Agradecimento pós-atendimento, escuta de feedback, convite ético para avaliação no Google e tratamento profissional de críticas."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <CopyScriptBox
              label="Agradecimento pós-consulta"
              text={`Olá, [nome]! Tudo bem?\n\nEm nome da equipe do Dr. Artelho, queremos agradecer pela confiança em nosso atendimento.\n\nEsperamos que você tenha tido uma boa experiência conosco.\n\nSempre que precisar, estaremos à disposição!`}
              config={config}
            />
            <CopyScriptBox
              label="Solicitação de feedback"
              text={`Oi, [nome]! Tudo bem?\n\nGostaríamos muito de saber como foi sua experiência com nosso atendimento.\n\nSua opinião é importante para que possamos melhorar cada vez mais.`}
              config={config}
            />
            <CopyScriptBox
              label="Avaliação no Google"
              text={`Que bom saber que você teve uma boa experiência, [nome]!\n\nCaso se sinta à vontade, você pode compartilhar sua avaliação no Google.\n\nSeu feedback é muito importante para nossa equipe.\n\n[Link de avaliação]`}
              config={config}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg border border-[#DCE4EE] p-4">
              <p className="font-bold text-[#08182B]">Proibição de Trocas por Avaliações</p>
              <p className="text-[#475E78] mt-1 leading-relaxed">
                Nunca ofereça recompensas, brindes, descontos ou vantagens em troca de avaliações
                positivas no Google. O convite deve ser sempre livre e opcional.
              </p>
            </div>
            <div className="rounded-lg border border-[#DCE4EE] p-4">
              <p className="font-bold text-[#08182B]">Gestão de Feedbacks Negativos</p>
              <p className="text-[#475E78] mt-1 leading-relaxed">
                Agradeça o relato sem ficar na defensiva, valide o desconforto, escale para a gestão
                do consultório quando pertinente e comunique ao paciente a providência tomada com
                respeito.
              </p>
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 18" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 19 */}
      <section id="cap-19" className="space-y-6">
        <ChapterBanner
          number={19}
          part="Parte IV · Jornada do Paciente e Pós-Consulta"
          title="Como Encerrar Corretamente uma Conversa"
          subtitle="O padrão de finalização cordial sem deixar mensagens importantes sem resposta e sem prolongar diálogos artificialmente."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <p className="text-sm text-[#1A314D] leading-relaxed">
            O padrão da equipe é finalizar atendimentos concluídos com agradecimento, confirmação ou
            acolhimento, evitando que agradecimentos ou decisões do paciente fiquem no vácuo. Ao
            mesmo tempo, não se deve prolongar artificialmente uma conversa com múltiplos "ok" apenas
            para ter a última mensagem — encerre com naturalidade e elegância.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CopyScriptBox
              label='Paciente: "Obrigada!"'
              text="Nós que agradecemos pela confiança, Maria! Estamos à disposição."
              config={config}
            />
            <CopyScriptBox
              label='Paciente: "Confirmado."'
              text="Perfeito, Maria! Agradecemos pela confirmação e estaremos te aguardando."
              config={config}
            />
            <CopyScriptBox
              label='Paciente: "Vou conversar com meus filhos."'
              text="Claro, Maria! Fique à vontade. Caso surja alguma dúvida, estou por aqui para te ajudar."
              config={config}
            />
            <CopyScriptBox
              label='Paciente: "Não vou conseguir marcar agora."'
              text="Compreendo, Maria. Agradecemos pelo seu contato e estaremos à disposição quando precisar."
              config={config}
            />
          </div>

          <PageFooter pageLabel="Capítulo 19" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 20 */}
      <section id="cap-20" className="space-y-6">
        <ChapterBanner
          number={20}
          part="Parte V · Comunicação Avançada e Operação"
          title="Atendimento de Pacientes Difíceis e Situações Delicadas"
          subtitle="Comunicação Não Violenta (CNV), validação emocional e 15 roteiros para momentos sensíveis sem usar vulnerabilidade como pressão."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="rounded-lg bg-[#08182B] text-white p-5 text-xs leading-relaxed">
            <strong>Base da Comunicação Não Violenta (CNV):</strong> 1) Observar o fato sem
            julgamento · 2) Reconhecer o sentimento do paciente · 3) Identificar a necessidade real
            por trás da reclamação · 4) Propor uma ação objetiva e respeitosa. Jamais use fragilidade
            emocional como instrumento de pressão comercial.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CH20_DIFFICULT_PATIENTS.map((item) => (
              <div key={item.profile} className="avoid-break space-y-1.5">
                <CopyScriptBox
                  label={item.profile}
                  meta={item.cnvStrategy}
                  text={item.script}
                  config={config}
                />
              </div>
            ))}
          </div>

          <PageFooter pageLabel="Capítulo 20" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 21 */}
      <section id="cap-21" className="space-y-6">
        <ChapterBanner
          number={21}
          part="Parte V · Comunicação Avançada e Operação"
          title="Atendimento Telefônico e Presencial"
          subtitle="Padrão de excelência para ligações em 9 passos, retorno de chamadas perdidas e hospitalidade acessível no Centro Clínico VivStar."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-[#DCE4EE] p-5 space-y-3">
              <h3 className="text-base font-bold text-[#08182B]">
                Protocolo de Atendimento Telefônico (9 Passos)
              </h3>
              <ol className="space-y-1.5 text-xs text-[#1A314D] list-decimal list-inside">
                <li>Apresentar-se com sorriso na voz ("Consultório Dr. Artelho Guimarães, [nome], bom dia!")</li>
                <li>Identificar o nome do paciente ou familiar</li>
                <li>Compreender a necessidade com escuta calma</li>
                <li>Explicar o atendimento particular / reembolso / valor com transparência</li>
                <li>Ofertar duas opções reais de horários</li>
                <li>Confirmar todos os dados em voz alta</li>
                <li>Registrar imediatamente o contato no sistema/CRM</li>
                <li>Enviar confirmação escrita pelo WhatsApp, quando autorizado</li>
                <li>Agradecer calorosamente antes de desligar</li>
              </ol>
            </div>

            <div className="space-y-4">
              <CopyScriptBox
                label="Script — Retorno de Ligações Não Atendidas (WhatsApp)"
                text={`Olá, [nome]! Tudo bem?\n\nIdentificamos uma ligação sua para o atendimento do Dr. Artelho.\n\nMeu nome é [secretária] e faço parte da equipe. Como posso te ajudar?`}
                config={config}
              />

              <div className="rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-5 space-y-2 text-xs">
                <h3 className="text-sm font-bold text-[#08182B]">
                  Padrão de Recepção Presencial (Centro Clínico VivStar)
                </h3>
                <ul className="space-y-1 text-[#1A314D]">
                  <li>• Recepção com contato visual imediato, sorriso e saudação pelo nome</li>
                  <li>• Atenção equilibrada ao paciente e ao acompanhante/cuidador</li>
                  <li>• Comunicação clara e pausada, principalmente com idosos</li>
                  <li>• Organização, limpeza e discrição da recepção (privacidade de dados)</li>
                  <li>• Atenção ativa a acessibilidade e dificuldades motoras (oferecer auxílio sem invadir)</li>
                  <li>• Comunicação transparente e respeitosa em caso de eventuais atrasos clínicos</li>
                  <li>• Despedida cordial na saída, confirmando próximos passos de retorno</li>
                </ul>
              </div>
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 21" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 22 */}
      <section id="cap-22" className="space-y-6">
        <ChapterBanner
          number={22}
          part="Parte V · Comunicação Avançada e Operação"
          title="Rotina Operacional Diária da Secretária"
          subtitle="Checklists estruturados para abertura, condução durante o expediente, fechamento diário e revisão semanal."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="avoid-break rounded-lg border border-[#DCE4EE] p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#1F5678] border-b border-[#DCE4EE] pb-2">
                Início do Expediente
              </h3>
              <ul className="space-y-1.5 text-[#1A314D]">
                <li>☐ Verificar novas mensagens recebidas</li>
                <li>☐ Responder contatos enviados fora do horário</li>
                <li>☐ Revisar ligações não atendidas</li>
                <li>☐ Conferir agenda completa do dia</li>
                <li>☐ Checar confirmações pendentes de hoje</li>
                <li>☐ Revisar contatos aguardando resposta</li>
                <li>☐ Mapear oportunidades de encaixe/agendamento</li>
                <li>☐ Organizar tarefas da cadência D1–D7</li>
              </ul>
            </div>

            <div className="avoid-break rounded-lg border border-[#DCE4EE] p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#1F5678] border-b border-[#DCE4EE] pb-2">
                Durante o Expediente
              </h3>
              <ul className="space-y-1.5 text-[#1A314D]">
                <li>☐ Priorizar novos contatos (meta 5 min)</li>
                <li>☐ Responder pacientes ativos com agilidade</li>
                <li>☐ Atualizar etiquetas no WhatsApp/CRM</li>
                <li>☐ Registrar novos agendamentos corretamente</li>
                <li>☐ Executar acompanhamentos programados</li>
                <li>☐ Conferir disponibilidade real da agenda</li>
                <li>☐ Compartilhar conteúdos pertinentes do Instagram</li>
                <li>☐ Encaminhar solicitações clínicas via protocolo</li>
              </ul>
            </div>

            <div className="avoid-break rounded-lg border border-[#DCE4EE] p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#1F5678] border-b border-[#DCE4EE] pb-2">
                Final do Expediente
              </h3>
              <ul className="space-y-1.5 text-[#1A314D]">
                <li>☐ Revisar todas as conversas em aberto</li>
                <li>☐ Confirmar consultas do próximo dia útil</li>
                <li>☐ Atualizar status de todos os contatos do dia</li>
                <li>☐ Registrar motivos comerciais de não conversão</li>
                <li>☐ Programar acompanhamentos e retornos autorizados</li>
                <li>☐ Conferir cancelamentos e faltas do dia</li>
                <li>☐ Acionar recuperação de reagendamentos</li>
                <li>☐ Lançar os indicadores numéricos do dia</li>
              </ul>
            </div>
          </div>

          <div className="avoid-break rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-5 text-xs">
            <h3 className="text-sm font-bold text-[#08182B] mb-2">
              Checklist Semanal (Sexta-feira / Fechamento da Semana)
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[#1A314D]">
              <li>☐ Consolidar tabela de indicadores para a Skale Marketing</li>
              <li>☐ Auditar contatos sem etiqueta ou sem nome atualizado</li>
              <li>☐ Revisar taxa de recuperação da cadência de 7 dias</li>
              <li>☐ Verificar estoque de links novos publicados no Instagram</li>
              <li>☐ Listar principais objeções da semana para alinhamento</li>
              <li>☐ Conferir confirmações da segunda-feira seguinte</li>
            </ul>
          </div>

          <PageFooter pageLabel="Capítulo 22" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 23 */}
      <section id="cap-23" className="space-y-6">
        <ChapterBanner
          number={23}
          part="Parte V · Comunicação Avançada e Operação"
          title="Indicadores Comerciais e Acompanhamento de Resultados"
          subtitle="Os 17 indicadores de performance, fórmulas exatas e modelo de relatório semanal para alinhamento com a Skale Marketing."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-lg bg-[#08182B] text-white p-4">
              <p className="text-[#7DD3FC] font-semibold">Taxa de Conversão</p>
              <p className="font-mono-tabular mt-1.5 text-sm">
                Consultas agendadas ÷ Total novos contatos × 100
              </p>
            </div>
            <div className="rounded-lg bg-[#08182B] text-white p-4">
              <p className="text-[#7DD3FC] font-semibold">Taxa de Comparecimento</p>
              <p className="font-mono-tabular mt-1.5 text-sm">
                Consultas realizadas ÷ Consultas agendadas × 100
              </p>
            </div>
            <div className="rounded-lg bg-[#08182B] text-white p-4">
              <p className="text-[#7DD3FC] font-semibold">Taxa de Recuperação</p>
              <p className="font-mono-tabular mt-1.5 text-sm">
                Recuperados ÷ Submetidos à cadência × 100
              </p>
            </div>
          </div>

          <p className="text-xs text-[#475E78] leading-relaxed">
            <strong>Sobre metas reais:</strong> Não utilize percentuais genéricos de internet como
            promessa universal. As metas da clínica devem ser definidas com a gestão e a Skale
            Marketing a partir da linha de base real medida nas primeiras semanas. Esses dados
            permitem diagnosticar com precisão se o gargalo está na qualidade dos anúncios, na
            velocidade de resposta, nas objeções ou na disponibilidade de agenda.
          </p>

          <div className="overflow-x-auto rounded-lg border border-[#DCE4EE]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#08182B] text-white">
                <tr>
                  <th className="p-2.5 font-semibold">Indicador</th>
                  <th className="p-2.5 font-semibold">Apuração / Fórmula</th>
                  <th className="p-2.5 font-semibold">Finalidade Gerencial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4EE]">
                {CH23_KPIS.map((k) => (
                  <tr key={k.name} className="bg-white">
                    <td className="p-2.5 font-semibold text-[#08182B]">{k.name}</td>
                    <td className="p-2.5 font-mono-tabular text-[11px] text-[#1F5678]">{k.formula}</td>
                    <td className="p-2.5 text-[#475E78]">{k.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PageFooter pageLabel="Capítulo 23" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 24 */}
      <section id="cap-24" className="space-y-6">
        <ChapterBanner
          number={24}
          part="Parte VI · Prática Aplicada e Biblioteca"
          title="Simulações Completas de Atendimento"
          subtitle="15 conversas completas de WhatsApp ponta a ponta — da abertura ao desfecho ético, com explicação estratégica detalhada."
        />

        <div className="space-y-6">
          {CH24_SIMULATIONS.map((sim) => (
            <WhatsAppSimulationCard key={sim.id} sim={sim} config={config} />
          ))}
        </div>
      </section>

      {/* CAPÍTULO 25 */}
      <section id="cap-25" className="space-y-6">
        <ChapterBanner
          number={25}
          part="Parte VI · Prática Aplicada e Biblioteca"
          title="Biblioteca de Scripts Prontos"
          subtitle="64 mensagens organizadas em 28 categorias para consulta rápida e adaptação humana à realidade de cada conversa."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-4 text-xs text-[#1A314D]">
            <strong>Atenção na utilização:</strong> Estes scripts são modelos de apoio e precisam
            sempre ser adaptados ao nome, gênero, contexto e ritmo de cada paciente para nunca
            soarem robóticos.
          </div>

          <div className="space-y-8">
            {SCRIPT_CATEGORIES.map((category) => {
              const items = CH25_SCRIPTS_LIBRARY.filter((s) => s.category === category);
              if (items.length === 0) return null;
              return (
                <div key={category} className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#1F5678] border-b border-[#DCE4EE] pb-1.5">
                    {category} ({items.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((item) => (
                      <CopyScriptBox
                        key={item.id}
                        label={`#${item.number.toString().padStart(2, '0')} · ${item.title}`}
                        meta={item.context}
                        isAudio={item.isAudio}
                        text={item.text}
                        config={config}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <PageFooter pageLabel="Capítulo 25" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 26 */}
      <section id="cap-26" className="space-y-6">
        <ChapterBanner
          number={26}
          part="Parte VII · Governança, Ética e Implantação"
          title="Erros que Fazem a Clínica Perder Pacientes"
          subtitle="Os 25 erros comerciais mais críticos no atendimento médico, seus impactos na experiência e conversão e a correção imediata."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="overflow-x-auto rounded-lg border border-[#DCE4EE]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#08182B] text-white">
                <tr>
                  <th className="p-2.5 font-semibold">#</th>
                  <th className="p-2.5 font-semibold">Erro Comercial</th>
                  <th className="p-2.5 font-semibold">Impacto Experiência / Conversão</th>
                  <th className="p-2.5 font-semibold">Correção Imediata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4EE]">
                {CH26_ERRORS.map((err) => (
                  <tr key={err.number} className="bg-white align-top">
                    <td className="p-2.5 font-mono-tabular font-bold text-[#286B95]">
                      {err.number.toString().padStart(2, '0')}
                    </td>
                    <td className="p-2.5">
                      <p className="font-bold text-[#991B1B]">{err.errorTitle}</p>
                      <p className="text-[#475E78] mt-0.5">{err.whatHappens}</p>
                    </td>
                    <td className="p-2.5 text-[#475E78]">
                      <p><strong>Experiência:</strong> {err.experienceImpact}</p>
                      <p className="mt-1"><strong>Conversão:</strong> {err.conversionImpact}</p>
                    </td>
                    <td className="p-2.5 text-[#08182B] font-medium">{err.correction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PageFooter pageLabel="Capítulo 26" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 27 */}
      <section id="cap-27" className="space-y-6">
        <ChapterBanner
          number={27}
          part="Parte VII · Governança, Ética e Implantação"
          title="Ética, Privacidade e Segurança no Atendimento Médico"
          subtitle="Limites estritos da atuação da secretária, conformidade com LGPD e Resolução CFM nº 2.336/2023 e protocolo diante de emergências."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg border border-[#DCE4EE] p-5 space-y-2">
              <h3 className="text-sm font-bold text-[#08182B]">
                Conformidade com a LGPD (Lei nº 13.709/2018)
              </h3>
              <p className="text-[#475E78] leading-relaxed">
                Informações referentes à saúde são classificadas como <strong>dados pessoais
                sensíveis</strong>. A secretária deve restringir dados clínicos aos sistemas
                autorizados da clínica, evitar colocar diagnósticos ou sintomas no nome salvo do
                contato telefônico, nunca compartilhar capturas de tela de terceiros e interromper
                imediatamente o contato comercial quando solicitado pelo titular.
              </p>
            </div>
            <div className="rounded-lg border border-[#DCE4EE] p-5 space-y-2">
              <h3 className="text-sm font-bold text-[#08182B]">
                Publicidade Médica (Resolução CFM nº 2.336/2023)
              </h3>
              <p className="text-[#475E78] leading-relaxed">
                A comunicação da clínica tem caráter informativo e ético. É proibido prometer cura,
                garantir resultados de consultas ou toxina botulínica, divulgar imagens simuladas
                como reais, expor pacientes sem termo de autorização ou oferecer vantagens em troca
                de avaliações. Depoimentos compartilhados devem ser sempre autênticos e autorizados.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-5">
            <h3 className="text-sm font-bold text-[#08182B] mb-3">
              As 13 Proibições Absolutas no Atendimento
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-[#1A314D]">
              {CH27_PROHIBITIONS.map((p, idx) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-[#991B1B]">
                    {(idx + 1).toString().padStart(2, '0')}.
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <UrgencyAlertBox />

          <PageFooter pageLabel="Capítulo 27" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 28 */}
      <section id="cap-28" className="space-y-6">
        <ChapterBanner
          number={28}
          part="Parte VII · Governança, Ética e Implantação"
          title="Avaliação do Treinamento e Plano de Implantação"
          subtitle="20 questões de múltipla escolha, 5 exercícios práticos com gabarito comentado e roteiro de implantação em 7 dias."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              Parte A · Avaliação Objetiva (20 Questões + Gabarito Comentado)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CH28_QUIZ.map((q) => (
                <div
                  key={q.id}
                  className="avoid-break rounded-lg border border-[#DCE4EE] p-4 text-xs space-y-2"
                >
                  <p className="font-bold text-[#08182B]">
                    {q.id.toString().padStart(2, '0')}. {q.question}
                  </p>
                  <ul className="space-y-1 text-[#475E78]">
                    {q.options.map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D'][idx];
                      const isCorrect = idx === q.correctIndex;
                      return (
                        <li
                          key={opt}
                          className={isCorrect ? 'font-semibold text-[#1F5678]' : ''}
                        >
                          {letter}) {opt}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="pt-2 border-t border-[#EBF1F7] text-[11px] text-[#1A314D]">
                    <strong>Gabarito ({['A', 'B', 'C', 'D'][q.correctIndex]}):</strong>{' '}
                    {q.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              Parte B · 5 Exercícios Práticos Comentados
            </h3>
            <div className="space-y-4">
              {CH28_EXERCISES.map((ex) => (
                <div
                  key={ex.id}
                  className="avoid-break rounded-lg border border-[#DCE4EE] p-4 text-xs space-y-2"
                >
                  <p className="font-bold text-[#08182B]">
                    Exercício {ex.id}: {ex.prompt}
                  </p>
                  <div>
                    <p className="font-semibold text-[#1F5678]">Critérios de Avaliação:</p>
                    <ul className="mt-1 space-y-0.5 text-[#475E78]">
                      {ex.criteria.map((c) => (
                        <li key={c}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded bg-[#F4F8FC] p-3 text-[#1A314D] whitespace-pre-line">
                    <strong className="block mb-1 text-[#08182B]">Resposta Modelo:</strong>
                    {ex.modelAnswer}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#08182B]">
              Parte C · Plano de Implantação em Sete Dias
            </h3>
            <div className="overflow-x-auto rounded-lg border border-[#DCE4EE]">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#08182B] text-white">
                  <tr>
                    <th className="p-2.5 font-semibold">Etapa</th>
                    <th className="p-2.5 font-semibold">Foco do Dia</th>
                    <th className="p-2.5 font-semibold">Atividade Prática e Revisão</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4EE]">
                  {CH28_IMPLEMENTATION_PLAN.map((row) => (
                    <tr key={row.day} className="bg-white">
                      <td className="p-2.5 font-bold text-[#08182B] whitespace-nowrap">{row.day}</td>
                      <td className="p-2.5 text-[#1A314D]">{row.focus}</td>
                      <td className="p-2.5 text-[#475E78]">{row.practice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 28" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 29 — GUIA RÁPIDO IMPRIMÍVEL */}
      <section id="cap-29" className="print-break-before space-y-6">
        <ChapterBanner
          number={29}
          part="Parte VII · Governança, Ética e Implantação"
          title="Guia Rápido para Consulta Diária"
          subtitle="Lâmina operacional condensada para imprimir e manter próxima ao computador durante todos os atendimentos."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-10 space-y-5">
          <div className="flex items-center justify-between border-b border-[#DCE4EE] pb-3">
            <BrandLogo variant="light" size="sm" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F5678]">
              Lâmina de Mesa · Consulta Rápida Diária
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg border border-[#DCE4EE] p-4 space-y-2">
              <p className="font-bold text-[#08182B]">1. Fluxo do 1º Atendimento (Meta: 5 min)</p>
              <p className="text-[#475E78]">
                Recebimento → Texto boas-vindas → Áudio 15–25s na sequência → Pergunta consultiva →
                Escuta → Geração de valor → Valor/Cartão → 2 opções de horário → Agendamento →
                Confirmação → Agradecimento.
              </p>
              <p className="font-semibold text-[#1F5678] pt-1">Texto Inicial:</p>
              <p className="text-[#1A314D] italic">
                "Olá, [nome]! Tudo bem? Que bom receber seu contato! Meu nome é{' '}
                {config.secretariaNome}, faço parte da equipe do Dr. Artelho Guimarães, neurologista,
                e vou te auxiliar por aqui."
              </p>
              <p className="font-semibold text-[#1F5678] pt-1">Áudio Inicial (15–25s):</p>
              <p className="text-[#1A314D] italic">
                "Oi, [nome], tudo bem? Seja muito bem-vindo! Antes de te passar as informações sobre
                a consulta, quero entender um pouquinho melhor o que você está precisando: é para
                você ou para algum familiar?"
              </p>
            </div>

            <div className="rounded-lg border border-[#DCE4EE] p-4 space-y-2">
              <p className="font-bold text-[#08182B]">2. Perguntas, Convênio e Preço</p>
              <p className="text-[#1A314D]">
                <strong>Perguntas:</strong> Para você ou familiar? / O que motivou a busca? / Já
                faz acompanhamento? / Mora em Rio Verde? / Prefere manhã ou tarde?
              </p>
              <p className="text-[#1A314D]">
                <strong>Unimed / Convênio:</strong> "O atendimento é exclusivamente particular, com
                documentação para reembolso conforme regras do plano. Você busca atendimento para
                você ou algum familiar?"
              </p>
              <p className="text-[#1A314D]">
                <strong>Valor:</strong> "O valor da consulta particular é R$ {config.valorConsulta},
                com opção de cartão ({config.condicoesParcelamento}). Posso verificar os horários?"
              </p>
              <p className="text-[#1A314D]">
                <strong>Oferta de horários:</strong> "Tenho terça às 10h ou quinta às 15h. Qual
                fica melhor?"
              </p>
            </div>

            <div className="rounded-lg border border-[#DCE4EE] p-4 space-y-1.5">
              <p className="font-bold text-[#08182B]">3. Cadência de 7 Dias</p>
              <p className="text-[#1A314D]">
                <strong>D1:</strong> Texto + Áudio (+ toque tarde) ·{' '}
                <strong>D2:</strong> Interesse leve ·{' '}
                <strong>D3:</strong> Vídeo educativo do tema ·{' '}
                <strong>D4:</strong> Pausa estratégica ·{' '}
                <strong>D5:</strong> Horário real disponível ·{' '}
                <strong>D6:</strong> Revisão interna ·{' '}
                <strong>D7:</strong> Encerramento cordial + Instagram.
              </p>
              <p className="font-bold text-[#08182B] pt-2">4. Checklist Diário</p>
              <p className="text-[#475E78]">
                Manhã: responder madrugada, checar agenda e D-1. Dia: SLA 5 min, etiquetas, cadências.
                Fim: atualizar CRM, registrar perdas e indicadores.
              </p>
            </div>

            <div className="rounded-lg border border-[#DCE4EE] p-4 space-y-2">
              <p className="font-bold text-[#08182B]">5. Regras de Ouro &amp; Urgência</p>
              <p className="text-[#1A314D]">
                Use sempre "você" e o nome do paciente · Nunca responda apenas "Sim/Não/Só
                particular" · Nunca diagnostique, altere dose ou interprete exame · Nunca coloque
                doença no nome salvo (LGPD) · Nunca invente vagas.
              </p>
              <div className="rounded bg-[#FEF2F2] border border-[#B91C1C]/30 p-2.5 text-[#7F1D1D]">
                <strong>URGÊNCIA (SAMU 192 / Pronto-Socorro):</strong> Suspeita de AVC, perda súbita
                de força, alteração repentina da fala, convulsão prolongada ou cefaleia súbita muito
                intensa → interromper venda e encaminhar imediatamente!
              </div>
            </div>
          </div>

          <PageFooter pageLabel="Guia Rápido · Capítulo 29" config={config} />
        </div>
      </section>

      {/* MENSAGEM FINAL INSTITUCIONAL */}
      <section
        id="mensagem-final"
        className="print-break-before a4-dark-sheet rounded-xl p-10 md:p-16 min-h-[700px] flex flex-col justify-between"
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-6">
          <BrandLogo variant="dark" size="md" />
          <span className="text-xs tracking-[0.2em] uppercase text-[#93C5FD]">
            Encerramento Institucional
          </span>
        </div>

        <div className="max-w-2xl mx-auto text-center space-y-6 my-12">
          <p className="font-display text-2xl md:text-3xl italic text-white leading-relaxed">
            "Cada mensagem recebida representa uma pessoa que está buscando atenção, orientação e
            cuidado."
          </p>
          <div className="space-y-4 text-sm md:text-base text-[#DDEAF7] leading-relaxed">
            <p>A excelência no atendimento começa antes mesmo da consulta médica.</p>
            <p>
              Ouvir com atenção, compreender a necessidade, transmitir segurança e conduzir cada
              atendimento com respeito são atitudes que fortalecem a confiança no profissional e
              fazem a diferença na experiência de cada paciente.
            </p>
            <p className="font-medium text-white">
              Nosso objetivo não é simplesmente preencher uma agenda. É construir relacionamentos,
              facilitar o acesso ao atendimento neurológico e oferecer uma experiência de excelência
              desde o primeiro contato.
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9CDE0]">
          <div>
            <p className="font-semibold text-white text-sm">Dr. Artelho Guimarães — Neurologista</p>
            <p>Centro Clínico VivStar · Rio Verde – GO · {config.crmRqe}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-white">Treinamento desenvolvido por Skale Marketing.</p>
            <p>Material de uso interno e confidencial.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
