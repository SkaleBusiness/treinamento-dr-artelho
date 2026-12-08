import React from 'react';
import { CHAPTERS_META, interpolateScript } from '../data/clinicDefaults';
import {
  CH1_BAD_SERVICE_IMPACTS,
  CH2_COMPARATIVE_EXAMPLES,
  CH2_ISOLATED_WORDS_EXPLANATION,
  CH2_PRINCIPLES,
  CH3_LEAD_PROFILES,
  CH4_ABSENCE_MESSAGES,
  CH4_RESPONSE_PROTOCOLS,
  CH5_FIRST_CONTACT_VARIATIONS,
  CH6_CLINICAL_SCRIPTS,
  CH8_INSURANCE_SCENARIOS,
  CH9_FINANCIAL_SCRIPTS,
  CH10_CLOSING_EXAMPLES,
} from '../data/chapters1to10';
import {
  CH11_ALTERNATIVE_FLOWS,
  CH11_CADENCE_DAYS,
  CH12_AUDIO_SCRIPTS,
  CH13_INSTAGRAM_LIBRARY_GUIDE,
  CH14_CRM_TAGS,
} from '../data/chapters11to23';
import { ClinicConfig } from '../types/manual';
import { BrandLogo } from './BrandLogo';
import { CopyScriptBox } from './CopyScriptBox';
import {
  CommercialFunnelDiagram,
  FirstContactFlowchart,
  InsuranceDecisionDiagram,
  UrgencyAlertBox,
} from './VisualDiagrams';

interface PartProps {
  config: ClinicConfig;
  onJumpToChapter: (slug: string) => void;
}

export const ChapterBanner: React.FC<{
  number: number;
  part: string;
  title: string;
  subtitle: string;
}> = ({ number, part, title, subtitle }) => (
  <div className="print-break-before a4-dark-sheet rounded-xl p-8 md:p-12 flex flex-col justify-between min-h-[260px] mb-8">
    <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
      <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#93C5FD]">
        {part}
      </span>
      <BrandLogo variant="dark" size="sm" />
    </div>
    <div className="my-8">
      <p className="font-mono-tabular text-sm font-semibold text-[#7DD3FC] mb-2">
        CAPÍTULO {number.toString().padStart(2, '0')}
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight">
        {title}
      </h2>
      <p className="text-sm md:text-base text-[#D4E4F4] mt-3 max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    </div>
    <div className="flex items-center justify-between text-[11px] text-[#9BB4CE] border-t border-white/15 pt-4">
      <span>Dr. Artelho Guimarães · Neurologista</span>
      <span>Manual de Excelência no Atendimento · Skale Marketing</span>
    </div>
  </div>
);

export const PageFooter: React.FC<{ pageLabel: string; config: ClinicConfig }> = ({
  pageLabel,
  config,
}) => (
  <footer className="mt-8 pt-4 border-t border-[#DCE4EE] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#647B93]">
    <span>
      Dr. Artelho Guimarães — Neurologista · {config.crmRqe} · Centro Clínico VivStar (Rio Verde – GO)
    </span>
    <span className="font-mono-tabular">
      Skale Marketing · Uso interno e confidencial · {pageLabel}
    </span>
  </footer>
);

export const ManualPartOne: React.FC<PartProps> = ({ config, onJumpToChapter }) => {
  return (
    <div className="space-y-8">
      {/* CAPA A4 */}
      <section
        id="capa"
        className="a4-dark-sheet rounded-xl p-10 md:p-16 min-h-[780px] flex flex-col justify-between relative overflow-hidden"
      >
        <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-8">
          <BrandLogo variant="dark" size="lg" />
          <div className="text-right text-xs text-[#B9CDE0] space-y-1">
            <p className="font-semibold text-white">Centro Clínico VivStar</p>
            <p>Rio Verde – Goiás</p>
            <p className="font-mono-tabular">{config.crmRqe}</p>
          </div>
        </div>

        <div className="my-12 max-w-2xl space-y-6">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#7DD3FC]">
            Treinamento Corporativo de Alta Performance em Saúde
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-white leading-[1.12]">
            MANUAL DE EXCELÊNCIA NO ATENDIMENTO
          </h1>
          <p className="text-lg md:text-xl text-[#DDEAF7] leading-relaxed font-normal">
            Treinamento Comercial, Conversão e Relacionamento com Pacientes
          </p>
          <div className="pt-4 border-t border-white/20 space-y-1 text-sm text-[#CDE0F2]">
            <p className="font-semibold text-white">Dr. Artelho Guimarães — Neurologista</p>
            <p>Atuação em Neurologia e Distúrbios do Movimento</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15 text-xs">
          <div>
            <p className="text-[#9BB4CE] uppercase tracking-wider text-[10px]">Desenvolvimento</p>
            <p className="text-white font-semibold mt-1">Desenvolvido por Skale Marketing</p>
          </div>
          <div>
            <p className="text-[#9BB4CE] uppercase tracking-wider text-[10px]">Público-Alvo</p>
            <p className="text-white font-semibold mt-1">Secretariado Médico &amp; Recepção</p>
          </div>
          <div>
            <p className="text-[#9BB4CE] uppercase tracking-wider text-[10px]">Classificação</p>
            <p className="text-white font-semibold mt-1">Material de uso interno e confidencial.</p>
          </div>
        </div>
      </section>

      {/* CONTEXTUALIZAÇÃO E SUMÁRIO */}
      <section id="sumario" className="print-break-before a4-sheet rounded-xl p-8 md:p-12 space-y-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE4EE] pb-5">
          <BrandLogo variant="light" size="sm" />
          <span className="text-xs font-medium text-[#475E78]">Contextualização &amp; Sumário Executivo</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#08182B]">
              Posicionamento e Escopo Clínico
            </h2>
            <p className="text-sm text-[#1A314D] leading-relaxed">
              O <strong>Dr. Artelho Guimarães</strong> é médico neurologista com atendimento em{' '}
              <strong>Rio Verde – GO</strong>, no <strong>Centro Clínico VivStar</strong>. Seu
              posicionamento dedica-se ao atendimento neurológico individualizado, à investigação
              diagnóstica criteriosa e ao acompanhamento de doenças neurológicas, com foco especial
              em <strong>distúrbios do movimento</strong>.
            </p>
            <div className="rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-4 space-y-2">
              <p className="text-xs font-semibold text-[#1F5678] uppercase tracking-wider">
                Áreas e Temas Considerados no Manual
              </p>
              <ul className="grid grid-cols-1 gap-1 text-xs text-[#1A314D]">
                <li>• Doença de Parkinson, Tremores e Tremor Essencial</li>
                <li>• Distonias, Blefaroespasmo e Espasmo Hemifacial</li>
                <li>• Espasticidade e Espasticidade pós-AVC</li>
                <li>• Coreia, Doença de Huntington e Movimentos Involuntários</li>
                <li>• Enxaqueca e Aplicação Terapêutica de Toxina Botulínica</li>
                <li>• Avaliações Neurológicas e Acompanhamento Contínuo</li>
              </ul>
            </div>

            <div className="rounded-lg border border-[#DCE4EE] p-4 space-y-1.5 text-xs text-[#475E78]">
              <p className="font-semibold text-[#08182B]">Diretrizes Comerciais Confirmadas</p>
              <p>• Atendimento exclusivamente particular.</p>
              <p>• Emissão de documentação necessária para solicitação de reembolso quando previsto nas regras do plano do paciente.</p>
              <p>• Pagamento por cartão disponível (condições exatas e política de retorno confirmadas pela clínica antes de informar).</p>
              <p>• Nenhum dado não confirmado é inventado neste manual.</p>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#08182B]">
              Sumário Organizado (29 Capítulos)
            </h2>
            <div className="divide-y divide-[#EBF1F7] border-y border-[#DCE4EE]">
              {CHAPTERS_META.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onJumpToChapter(ch.slug)}
                  className="w-full py-2 px-1 flex items-baseline justify-between gap-4 text-left hover:bg-[#F4F8FC] transition-colors cursor-pointer group"
                >
                  <span className="text-xs text-[#1A314D] group-hover:text-[#08182B]">
                    <span className="font-mono-tabular font-semibold text-[#286B95] mr-2">
                      Cap. {ch.id.toString().padStart(2, '0')}
                    </span>
                    <span className="font-medium">{ch.title}</span>
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[#647B93] shrink-0">
                    p. {ch.pageRef}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => onJumpToChapter('mensagem-final')}
                className="w-full py-2 px-1 flex items-baseline justify-between gap-4 text-left hover:bg-[#F4F8FC] transition-colors cursor-pointer"
              >
                <span className="text-xs font-semibold text-[#08182B]">
                  Mensagem Final do Treinamento &amp; Encerramento Institucional
                </span>
                <span className="font-mono-tabular text-[11px] text-[#647B93] shrink-0">
                  p. 100
                </span>
              </button>
            </div>
          </div>
        </div>

        <PageFooter pageLabel="Sumário · Pág. 02" config={config} />
      </section>

      {/* CAPÍTULO 1 */}
      <section id="cap-1" className="space-y-6">
        <ChapterBanner
          number={1}
          part="Parte I · Fundamentos e Mentalidade"
          title="A Secretária como Parte Fundamental da Experiência do Paciente"
          subtitle="Por que o atendimento no WhatsApp, no telefone e na recepção define a percepção sobre o médico antes mesmo da entrada no consultório."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="prose-editorial max-w-3xl space-y-4 text-sm md:text-[15px] leading-relaxed text-[#1A314D]">
            <p>
              Muitas clínicas ainda cometem o erro de enxergar a secretária apenas como alguém
              encarregada de responder perguntas rápidas e preencher horários vagos na agenda. No
              consultório do <strong>Dr. Artelho Guimarães</strong>, essa visão é insuficiente e
              prejudica tanto o paciente quanto o resultado comercial da clínica.
            </p>
            <p>
              A secretária representa o <strong>primeiro contato humano</strong> do paciente com o
              médico. Muito antes de conhecer o Dr. Artelho pessoalmente no Centro Clínico VivStar,
              o paciente ou seu familiar avalia a seriedade, o preparo e a empatia do profissional
              pela forma como foi acolhido pelo WhatsApp, por telefone ou na recepção.
            </p>
          </div>

          <blockquote className="avoid-break rounded-lg bg-[#08182B] text-white p-7 text-center my-6">
            <p className="font-display text-xl md:text-2xl italic leading-snug">
              "Não atendemos apenas mensagens. Atendemos pessoas que estão procurando ajuda."
            </p>
          </blockquote>

          <div className="space-y-3 text-sm text-[#1A314D] leading-relaxed">
            <h3 className="text-lg font-bold text-[#08182B]">
              O Contexto Específico do Paciente Neurológico
            </h3>
            <p>
              Diferente de um atendimento varejista comum, quem busca um neurologista frequentemente
              convive com dores recorrentes, tremores visíveis que geram constrangimento,
              limitações motoras após um AVC, rigidez progressiva, medo de diagnósticos como
              Doença de Parkinson ou Doença de Huntington, além de sobrecarga emocional dos
              familiares e cuidadores. Responder com frieza diante dessa fragilidade afasta quem
              precisa de amparo.
            </p>
            <p>
              Por isso, <strong>responder uma mensagem não significa atender bem</strong>. Atender
              com excelência significa conduzir a conversa, demonstrar interesse genuíno, entender a
              necessidade antes de despejar regras e facilitar a tomada de decisão com respeito.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#08182B] mb-3">
              Os 7 Impactos Diretos de um Atendimento Ruim
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CH1_BAD_SERVICE_IMPACTS.map((item, idx) => (
                <div
                  key={item.area}
                  className="avoid-break rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-4"
                >
                  <p className="text-xs font-bold text-[#1F5678]">
                    {(idx + 1).toString().padStart(2, '0')}. {item.area}
                  </p>
                  <p className="text-xs text-[#475E78] mt-1 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 01" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 2 */}
      <section id="cap-2" className="space-y-6">
        <ChapterBanner
          number={2}
          part="Parte I · Fundamentos e Mentalidade"
          title="Os Princípios Inegociáveis do Atendimento"
          subtitle="As 23 diretrizes de postura, linguagem e ética que diferenciam simplesmente responder mensagens de conduzir um atendimento memorável."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-[#08182B] mb-2">
              Responder vs. Conduzir um Atendimento
            </h3>
            <p className="text-sm text-[#1A314D] leading-relaxed">
              Quem apenas <em>responde</em> devolve uma palavra isolada ("Sim", "Não", "Só
              particular", "Disponha", "Agendado", "Ok") e transfere ao paciente o peso de manter o
              diálogo vivo. Quem <em>conduz</em> acolhe pelo nome, entrega a informação com
              clareza, valida o contexto e orienta naturalmente o próximo passo da conversa.
            </p>
          </div>

          {/* Por que palavras isoladas falham */}
          <div className="avoid-break overflow-x-auto rounded-lg border border-[#DCE4EE]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#08182B] text-white">
                <tr>
                  <th className="p-3 font-semibold">Resposta Isolada</th>
                  <th className="p-3 font-semibold">Percepção no Paciente</th>
                  <th className="p-3 font-semibold">Substituição Correta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4EE]">
                {CH2_ISOLATED_WORDS_EXPLANATION.map((row) => (
                  <tr key={row.word} className="bg-white">
                    <td className="p-3 font-semibold text-[#991B1B] whitespace-nowrap">{row.word}</td>
                    <td className="p-3 text-[#475E78]">{row.perception}</td>
                    <td className="p-3 text-[#08182B]">{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 23 Princípios */}
          <div>
            <h3 className="text-lg font-bold text-[#08182B] mb-3">
              Os 23 Princípios Inegociáveis da Equipe
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CH2_PRINCIPLES.map((p) => (
                <div
                  key={p.num}
                  className="avoid-break rounded-lg border border-[#DCE4EE] p-3.5 flex gap-3"
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#286B95] shrink-0">
                    {p.num}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#08182B]">{p.rule}</p>
                    <p className="text-xs text-[#475E78] mt-1">{p.why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 15 Comparativos */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              15 Exemplos Comparativos: Inadequado vs. Humanizado
            </h3>
            <div className="space-y-4">
              {CH2_COMPARATIVE_EXAMPLES.map((ex) => (
                <div
                  key={ex.id}
                  className="avoid-break rounded-lg border border-[#DCE4EE] overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-[#F4F8FC] border-b border-[#DCE4EE] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#08182B]">
                      Exemplo {ex.id.toString().padStart(2, '0')} · {ex.scenario}
                    </span>
                    <span className="text-[#475E78] italic">Paciente: "{ex.patientMessage}"</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DCE4EE] text-xs">
                    <div className="p-4 bg-[#FEF2F2]/60">
                      <p className="font-bold text-[#991B1B] mb-1.5">Atendimento Inadequado</p>
                      <p className="text-[#7F1D1D] whitespace-pre-line">{ex.inadequateReply}</p>
                      <p className="mt-2 pt-2 border-t border-[#FECACA] text-[11px] text-[#991B1B]">
                        <strong>Por que falha:</strong> {ex.whyItFails}
                      </p>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="font-bold text-[#1F5678] mb-1.5">Atendimento Adequado</p>
                      <p className="text-[#1A314D] whitespace-pre-line leading-relaxed">
                        {interpolateScript(ex.humanizedReply, config)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 02" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 3 */}
      <section id="cap-3" className="space-y-6">
        <ChapterBanner
          number={3}
          part="Parte I · Fundamentos e Mentalidade"
          title="Entendendo o Paciente que Vem do Tráfego Pago"
          subtitle="Como pensam os contatos de Instagram, Facebook e Google, a classificação por temperatura e a proteção do investimento em marketing."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <p className="text-sm text-[#1A314D] leading-relaxed">
            Diferente de quem recebe uma indicação pessoal de um parente próximo, o paciente que
            clica em um anúncio no <strong>Instagram, Facebook ou Google</strong> frequentemente está
            no meio de uma pesquisa comparativa. Ele ainda não conhece o Dr. Artelho pessoalmente,
            pode estar conversando simultaneamente com outras clínicas, tem dúvidas legítimas sobre
            valores e convênio, precisa alinhar com a família ou pode simplesmente estar buscando
            informações para outra pessoa.
          </p>

          <div className="avoid-break rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-5">
            <h3 className="text-sm font-bold text-[#08182B] mb-2">
              10 Características Comuns do Lead de Tráfego Pago
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#1A314D]">
              <li>• Ainda não conhece a trajetória do médico</li>
              <li>• Não sabe como funciona a consulta particular</li>
              <li>• Está pesquisando alternativas em Rio Verde e região</li>
              <li>• Pode estar comparando outras clínicas agora mesmo</li>
              <li>• Ainda não decidiu agendar nesta semana</li>
              <li>• Possui receio inicial sobre o investimento financeiro</li>
              <li>• Tem dúvidas se o convênio cobre ou reembolsa</li>
              <li>• Precisa conversar com cônjuge ou filhos antes</li>
              <li>• Muitas vezes busca atendimento para um familiar idoso</li>
              <li>• Abandona a conversa se não perceber valor logo</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#08182B] mb-3">
              Classificação de Perfis e Adaptação da Comunicação
            </h3>
            <div className="space-y-3">
              {CH3_LEAD_PROFILES.map((p) => (
                <div
                  key={p.tier}
                  className="avoid-break rounded-lg border border-[#DCE4EE] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 text-xs"
                >
                  <div className="md:col-span-3">
                    <p className="font-bold text-[#08182B] text-sm">{p.tier}</p>
                    <p className="text-[#475E78] mt-1">{p.definition}</p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-semibold text-[#1F5678]">Como identificar</p>
                    <p className="text-[#1A314D] mt-1">{p.signals}</p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="font-semibold text-[#08182B]">Como adaptar a abordagem</p>
                    <p className="text-[#1A314D] mt-1">{p.approach}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="avoid-break rounded-lg bg-[#08182B] text-white p-5 text-xs leading-relaxed">
            <p className="font-bold text-[#7DD3FC] uppercase tracking-wider mb-1">
              Responsabilidade sobre o Investimento da Clínica
            </p>
            <p>
              Cada contato gerado por anúncios representa investimento financeiro real realizado pela
              clínica junto à Skale Marketing. Deixar uma mensagem sem resposta, responder tarde
              demais, encerrar após a pergunta sobre Unimed ou não fazer acompanhamento desperdiça
              diretamente esse orçamento e priva o paciente de um bom atendimento.
            </p>
          </div>

          <PageFooter pageLabel="Capítulo 03" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 4 */}
      <section id="cap-4" className="space-y-6">
        <ChapterBanner
          number={4}
          part="Parte I · Fundamentos e Mentalidade"
          title="Velocidade de Resposta"
          subtitle="Por que responder em até 5 minutos multiplica a conversão e os protocolos exatos para cada turno e origem de contato."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <p className="text-sm text-[#1A314D] leading-relaxed">
            Quando um paciente envia mensagem pelo WhatsApp após ver um anúncio ou pesquisar no
            Google, sua atenção e urgência emocional estão no pico naquele exato instante. Se a
            clínica demora horas para responder, ele envia mensagem para outros consultórios, volta
            ao trabalho ou perde o impulso de cuidar daquele sintoma. Por isso, a{' '}
            <strong>meta operacional do consultório é responder em até 5 minutos</strong> durante o
            expediente, sempre que possível.
          </p>

          <div className="avoid-break overflow-x-auto rounded-lg border border-[#DCE4EE]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#08182B] text-white">
                <tr>
                  <th className="p-3 font-semibold">Cenário de Entrada</th>
                  <th className="p-3 font-semibold">Meta / SLA</th>
                  <th className="p-3 font-semibold">Protocolo Operacional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4EE]">
                {CH4_RESPONSE_PROTOCOLS.map((row) => (
                  <tr key={row.scenario} className="bg-white">
                    <td className="p-3 font-semibold text-[#08182B]">{row.scenario}</td>
                    <td className="p-3 font-mono-tabular font-semibold text-[#1F5678]">
                      {row.sla}
                    </td>
                    <td className="p-3 text-[#475E78]">{row.procedure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              Mensagens Automáticas de Ausência (Apoio, Nunca Substitutas)
            </h3>
            <p className="text-xs text-[#475E78]">
              Mensagens automáticas servem apenas para acolher fora do horário e informar quando o
              atendimento humano será retomado. No início do expediente seguinte, a secretária deve
              assumir cada conversa manualmente pelo nome do paciente.
            </p>
            <div className="grid grid-cols-1 gap-4">
              {CH4_ABSENCE_MESSAGES.map((msg) => (
                <CopyScriptBox
                  key={msg.title}
                  label={msg.title}
                  text={msg.text}
                  config={config}
                />
              ))}
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 04" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 5 */}
      <section id="cap-5" className="space-y-6">
        <ChapterBanner
          number={5}
          part="Parte II · Condução Comercial e Clínica"
          title="Fluxo Ideal do Primeiro Atendimento"
          subtitle="A sequência padronizada em 13 etapas com texto acolhedor seguido imediatamente por áudio humanizado de 15 a 25 segundos."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <FirstContactFlowchart />

          <div className="space-y-3 text-sm text-[#1A314D] leading-relaxed">
            <h3 className="text-lg font-bold text-[#08182B]">
              Regra da Dupla Imediata: Texto + Áudio na Mesma Sequência
            </h3>
            <p>
              No primeiro atendimento, a secretária envia a mensagem de texto de boas-vindas e,{' '}
              <strong>sem esperar o paciente responder</strong>, grava e envia imediatamente um
              áudio curto de <strong>15 a 25 segundos</strong>. Caso o paciente avise que prefere
              texto ou possua dificuldade auditiva, adapte na hora para comunicação escrita.
            </p>
            <div className="rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-4 text-xs text-[#1A314D]">
              <p className="font-bold text-[#08182B] mb-1">
                Técnica Vocal de Gravação (Evite Leitura Robótica)
              </p>
              <p>
                A voz deve transmitir simpatia, tranquilidade, interesse, segurança, acolhimento e
                disponibilidade. <strong>Dica prática:</strong> sorria naturalmente enquanto grava
                o áudio — a musculatura facial muda a ressonância da voz e o paciente sente
                hospitalidade imediatamente.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CopyScriptBox
              label="Script Inicial — Mensagem de Texto"
              text={`Olá, [nome]! Tudo bem?\n\nQue bom receber seu contato!\n\nMeu nome é [nome da secretária], faço parte da equipe de atendimento do Dr. Artelho Guimarães, neurologista, e vou te auxiliar por aqui.`}
              config={config}
            />
            <CopyScriptBox
              label="Script Inicial — Áudio Humanizado"
              meta="15 a 25s"
              isAudio
              text={`Oi, [nome], tudo bem? Seja muito bem-vindo ao nosso atendimento! Antes de te passar as informações sobre a consulta, quero entender um pouquinho melhor o que você está precisando. Você está buscando atendimento para você ou para algum familiar? Pode me contar com tranquilidade, assim consigo te orientar da melhor forma.`}
              config={config}
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              5 Variações de Primeiro Atendimento por Origem
            </h3>
            {CH5_FIRST_CONTACT_VARIATIONS.map((v) => (
              <div
                key={v.channel}
                className="avoid-break rounded-lg border border-[#DCE4EE] p-4 space-y-3"
              >
                <p className="text-xs font-bold text-[#1F5678] uppercase tracking-wider">
                  {v.channel}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <CopyScriptBox label="Texto de abertura" text={v.text} config={config} />
                  <CopyScriptBox
                    label="Áudio na sequência"
                    meta="15–25s"
                    isAudio
                    text={v.audio}
                    config={config}
                  />
                </div>
              </div>
            ))}
          </div>

          <PageFooter pageLabel="Capítulo 05" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 6 */}
      <section id="cap-6" className="space-y-6">
        <ChapterBanner
          number={6}
          part="Parte II · Condução Comercial e Clínica"
          title="Entender a Necessidade Antes de Apresentar a Consulta"
          subtitle="Escuta ativa, perguntas consultivas sem interrogatório, 10 roteiros por condição neurológica e sinais vermelhos de urgência."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <UrgencyAlertBox />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-[#08182B]">
                Perguntas Consultivas (1 ou 2 por vez)
              </h3>
              <p className="text-xs text-[#475E78] leading-relaxed">
                Nunca dispare uma lista de 6 perguntas juntas. Escolha apenas 1 ou 2 de acordo com a
                conversa para personalizar a orientação sem fazer pré-consulta médica:
              </p>
              <ul className="text-xs text-[#1A314D] space-y-1.5 pt-1">
                <li>• O atendimento seria para você ou para algum familiar?</li>
                <li>• O que motivou você a procurar um neurologista neste momento?</li>
                <li>• Você já realiza algum acompanhamento neurológico?</li>
                <li>• Está buscando uma primeira avaliação ou dar continuidade a um tratamento?</li>
                <li>• Há quanto tempo você procura atendimento para essa situação?</li>
                <li>• Você mora em Rio Verde ou em outra cidade?</li>
                <li>• Existe algum período do dia que facilite o seu agendamento?</li>
              </ul>
            </div>

            <div className="space-y-3">
              <CopyScriptBox
                label="Exemplo Prático — Paciente com Tremores"
                text={`Entendi, [nome]. Imagino o quanto isso pode estar interferindo na sua rotina.\n\nO Dr. Artelho possui atuação voltada aos distúrbios do movimento, incluindo a avaliação de pacientes com tremores.\n\nPosso te explicar como funciona a consulta e verificar os horários disponíveis para você?`}
                config={config}
              />
              <CopyScriptBox
                label="Exemplo Prático — Familiar com Parkinson"
                text={`Entendi, [nome]. Que bom que você está buscando esse acompanhamento para ela.\n\nO Dr. Artelho realiza atendimento de pacientes com Parkinson, avaliando individualmente as necessidades de cada caso.\n\nSua mãe já realiza acompanhamento neurológico ou vocês estão buscando uma nova avaliação?`}
                config={config}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              10 Roteiros Específicos por Perfil Clínico
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CH6_CLINICAL_SCRIPTS.map((cs) => (
                <div key={cs.id} className="avoid-break space-y-2">
                  <CopyScriptBox
                    label={cs.condition}
                    meta={cs.focusArea}
                    text={cs.script}
                    config={config}
                  />
                  <p className="text-[11px] text-[#475E78] px-1">
                    <strong>Nota estratégica:</strong> {cs.strategicNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 06" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 7 */}
      <section id="cap-7" className="space-y-6">
        <ChapterBanner
          number={7}
          part="Parte II · Condução Comercial e Clínica"
          title="Como Gerar Valor Antes de Apresentar o Preço"
          subtitle="A diferença entre preço financeiro e valor percebido — como destacar os diferenciais reais do Dr. Artelho sem exageros nem promessas."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#1A314D] leading-relaxed">
            <div className="rounded-lg border border-[#DCE4EE] p-5">
              <h3 className="font-bold text-[#08182B] mb-2">Preço (Número Isolado)</h3>
              <p className="text-xs text-[#475E78]">
                Quando a secretária informa apenas o valor em reais antes de compreender o caso, o
                paciente não tem critérios técnicos para comparar e tende a escolher a opção mais
                barata ou desistir.
              </p>
            </div>
            <div className="rounded-lg border border-[#286B95]/40 bg-[#F4F8FC] p-5">
              <h3 className="font-bold text-[#1F5678] mb-2">Percepção de Valor (Cuidado Real)</h3>
              <p className="text-xs text-[#1A314D]">
                Quando o paciente entende que haverá investigação cuidadosa, análise do histórico e
                atuação em distúrbios do movimento, o investimento faz sentido e transmite segurança.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#DCE4EE] p-5">
            <h3 className="text-sm font-bold text-[#08182B] mb-3">
              Atributos Verdadeiros Permitidos (Sem Inventar Duração ou Exames)
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1A314D]">
              <li>• Atendimento individualizado</li>
              <li>• Avaliação neurológica criteriosa</li>
              <li>• Investigação das queixas apresentadas</li>
              <li>• Análise completa do histórico clínico</li>
              <li>• Atenção às necessidades específicas do caso</li>
              <li>• Atuação com foco em distúrbios do movimento</li>
              <li>• Planejamento terapêutico conforme avaliação médica</li>
              <li>• Acompanhamento longitudinal quando indicado</li>
            </ul>
          </div>

          <CopyScriptBox
            label="Script Principal de Geração de Valor"
            text={`Entendi, [nome].\n\nPelo que você me contou, uma avaliação neurológica pode ajudar a esclarecer melhor essa situação.\n\nO atendimento do Dr. Artelho é individualizado, considerando o histórico, os sintomas e as necessidades de cada paciente, para que ele possa avaliar o caso e orientar os próximos passos.\n\nPosso te explicar como funciona o agendamento?`}
            config={config}
          />

          <div className="rounded-lg bg-[#08182B] text-white p-5 text-xs leading-relaxed">
            <p className="font-bold text-[#7DD3FC] uppercase tracking-wider mb-1">
              Regra da Transparência Direta
            </p>
            <p>
              Se o paciente perguntar diretamente o preço ou se atende convênio,{' '}
              <strong>nunca esconda ou enrole</strong> para responder. Responda com clareza
              imediata (R$ [valor], opção de cartão, modalidade particular) e, na mesma mensagem,
              continue conduzindo a conversa com uma pergunta consultiva sobre a necessidade dele.
            </p>
          </div>

          <PageFooter pageLabel="Capítulo 07" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 8 */}
      <section id="cap-8" className="space-y-6">
        <ChapterBanner
          number={8}
          part="Parte II · Condução Comercial e Clínica"
          title="Como Contornar a Objeção do Convênio"
          subtitle="Estratégia central para transformar perguntas sobre Unimed e outros planos em conversas consultivas produtivas e éticas."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <InsuranceDecisionDiagram />

          <div className="rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] p-5">
            <h3 className="text-sm font-bold text-[#7F1D1D] mb-2">
              O que NÃO fazer diante de perguntas sobre Unimed / Convênio
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#7F1D1D]">
              <li>• Responder apenas "Não atendemos" ou "Só particular"</li>
              <li>• Encerrar a conversa logo após informar que é particular</li>
              <li>• Enviar textões institucionais longos e impessoais</li>
              <li>• Insistir em reembolso após o paciente dizer que não tem</li>
              <li>• Criticar médicos ou serviços de convênios</li>
              <li>• Pressionar financeiramente ou deixar de investigar a queixa</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              10 Cenários Completos de Objeções de Convênio
            </h3>
            {CH8_INSURANCE_SCENARIOS.map((item) => (
              <div
                key={item.id}
                className="avoid-break rounded-lg border border-[#DCE4EE] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#08182B]">{item.title}</span>
                  <span className="text-[11px] font-medium text-[#1F5678]">
                    {item.continueOpportunity
                      ? 'Oportunidade ativa · Manter condução'
                      : 'Respeitar decisão · Encerramento ético'}
                  </span>
                </div>
                <p className="text-xs text-[#475E78] italic">
                  Paciente diz: "{item.patientSays}"
                </p>
                <CopyScriptBox
                  label="Resposta recomendada"
                  meta={item.commercialGoal}
                  text={item.recommendedReply}
                  config={config}
                />
              </div>
            ))}
          </div>

          <PageFooter pageLabel="Capítulo 08" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 9 */}
      <section id="cap-9" className="space-y-6">
        <ChapterBanner
          number={9}
          part="Parte II · Condução Comercial e Clínica"
          title="Apresentação do Valor e Formas de Pagamento"
          subtitle="Comunicação segura do investimento da consulta, pagamento por cartão, transparência em toxina botulínica e 11 cenários financeiros."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="rounded-lg bg-[#F4F8FC] border border-[#DCE4EE] p-4 text-xs text-[#1A314D] leading-relaxed">
            <p className="font-bold text-[#08182B] mb-1">
              Postura de Segurança e Campos Confirmados
            </p>
            <p>
              Nunca utilize expressões que diminuam a consulta ("é só X reais", "infelizmente o
              preço é esse"). Informe o valor com naturalidade e sempre lembre que condições de
              parcelamento, taxas e política de retorno devem refletir exclusivamente o que foi
              confirmado pela gestão do consultório.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CH9_FINANCIAL_SCRIPTS.map((item) => (
              <div key={item.id} className="avoid-break space-y-1.5">
                <CopyScriptBox
                  label={item.title}
                  meta={`Paciente: "${item.patientSays}"`}
                  text={item.recommendedReply}
                  config={config}
                />
                <p className="text-[11px] text-[#475E78] px-1">
                  <strong>Objetivo:</strong> {item.commercialGoal}
                </p>
              </div>
            ))}
          </div>

          <PageFooter pageLabel="Capítulo 09" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 10 */}
      <section id="cap-10" className="space-y-6">
        <ChapterBanner
          number={10}
          part="Parte II · Condução Comercial e Clínica"
          title="Técnicas de Condução para o Agendamento"
          subtitle="Fechamento consultivo e respeitoso: substituindo perguntas abertas por opções concretas e escassez estritamente verdadeira."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] p-4">
              <p className="font-bold text-[#991B1B]">Evitar perguntas excessivamente abertas</p>
              <p className="mt-1 text-[#7F1D1D]">
                "Você quer marcar?" ou "Que dia você pode?" transferem atrito decisório para o
                paciente e esfriam a conversa.
              </p>
            </div>
            <div className="rounded-lg border border-[#286B95]/40 bg-[#F4F8FC] p-4">
              <p className="font-bold text-[#1F5678]">Regra Ética da Escassez Verdadeira</p>
              <p className="mt-1 text-[#1A314D]">
                Nunca invente poucas vagas, cancelamentos fictícios ou agenda lotada. Utilize
                avisos de poucos horários somente quando refletirem a realidade da semana.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CH10_CLOSING_EXAMPLES.map((ex) => (
              <CopyScriptBox
                key={ex.technique}
                label={ex.technique}
                text={ex.script}
                config={config}
              />
            ))}
          </div>

          <PageFooter pageLabel="Capítulo 10" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 11 */}
      <section id="cap-11" className="space-y-6">
        <ChapterBanner
          number={11}
          part="Parte III · Recuperação, Canais e CRM"
          title="Fluxo de Cadência Comercial de Sete Dias"
          subtitle="Acompanhamento estratégico sem insistência robótica, intervalos nos dias 4 e 6, e 7 cadências alternativas por perfil de objeção."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="rounded-lg bg-[#08182B] text-white p-4 text-xs leading-relaxed">
            <strong>Regra de Interrupção Imediata:</strong> A cadência deve ser interrompida no
            exato momento em que o paciente responder, agendar, recusar o atendimento ou solicitar que
            não sejam enviadas novas mensagens. Nunca reinicie uma cadência genérica.
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#DCE4EE]">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#08182B] text-white">
                <tr>
                  <th className="p-2.5 font-semibold">Dia</th>
                  <th className="p-2.5 font-semibold">Objetivo &amp; Canal</th>
                  <th className="p-2.5 font-semibold">Mensagem Sugerida</th>
                  <th className="p-2.5 font-semibold">Ação / Interrupção</th>
                  <th className="p-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4EE]">
                {CH11_CADENCE_DAYS.map((row) => (
                  <tr key={row.day} className="bg-white align-top">
                    <td className="p-2.5 font-bold text-[#08182B] whitespace-nowrap w-[58px]">{row.day}</td>
                    <td className="p-2.5 w-[20%]">
                      <p className="font-semibold text-[#1F5678]">{row.title}</p>
                      <p className="text-[#475E78] mt-0.5">{row.objective}</p>
                      <p className="text-[11px] text-[#647B93] mt-0.5">{row.channel}</p>
                    </td>
                    <td className="p-2.5 text-[#1A314D] whitespace-pre-line w-[32%]">
                      {interpolateScript(row.message, config)}
                    </td>
                    <td className="p-2.5 text-[#475E78] w-[26%]">
                      <p>{row.secretaryAction}</p>
                      <p className="text-[11px] text-[#08182B] mt-1">
                        <strong>Para se:</strong> {row.stopCondition}
                      </p>
                    </td>
                    <td className="p-2.5 font-medium text-[#1F5678] w-[14%]">
                      {row.contactStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#08182B]">
              7 Fluxos Alternativos Personalizados por Estágio
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {CH11_ALTERNATIVE_FLOWS.map((alt) => (
                <div
                  key={alt.id}
                  className="avoid-break rounded-lg border border-[#DCE4EE] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#08182B]">{alt.scenario}</h4>
                    <span className="text-xs text-[#475E78]">{alt.trigger}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {alt.steps.map((s) => (
                      <div key={s.timing} className="rounded bg-[#F8FBFE] border border-[#DCE4EE] p-3 text-xs">
                        <p className="font-bold text-[#1F5678]">
                          {s.timing} · {s.action}
                        </p>
                        <p className="text-[#1A314D] mt-1.5 leading-relaxed">
                          {interpolateScript(s.script, config)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#475E78]">
                    <strong>Regra do fluxo:</strong> {alt.rule}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 11" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 12 */}
      <section id="cap-12" className="space-y-6">
        <ChapterBanner
          number={12}
          part="Parte III · Recuperação, Canais e CRM"
          title="Utilização de Áudios no WhatsApp"
          subtitle="Técnicas de gravação, limites de tempo e 11 roteiros práticos com orientação exata de duração e tom de voz."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <div className="rounded-lg border border-[#DCE4EE] bg-[#F4F8FC] p-5">
            <h3 className="text-sm font-bold text-[#08182B] mb-2">
              Regras de Ouro para Áudios Profissionais
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#1A314D]">
              <li>• Manter duração curta (15–25s no início; nunca passar de 30–40s)</li>
              <li>• Gravar em ambiente silencioso e sem ruídos externos</li>
              <li>• Manter boa dicção, tom natural e sem demonstrar pressa</li>
              <li>• Nunca enviar vários áudios consecutivos na mesma hora</li>
              <li>• Não falar valores, datas ou endereços apenas em áudio (sempre registrar por escrito)</li>
              <li>• Respeitar imediatamente pacientes que preferem texto</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CH12_AUDIO_SCRIPTS.map((aud) => (
              <div key={aud.id} className="avoid-break space-y-1.5">
                <CopyScriptBox
                  label={aud.situation}
                  meta={`${aud.duration} · Tom: ${aud.toneOfVoice}`}
                  isAudio
                  text={aud.script}
                  config={config}
                />
                <p className="text-[11px] text-[#475E78] px-1">
                  <strong>Orientação:</strong> {aud.usageTip}
                </p>
              </div>
            ))}
          </div>

          <PageFooter pageLabel="Capítulo 12" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 13 */}
      <section id="cap-13" className="space-y-6">
        <ChapterBanner
          number={13}
          part="Parte III · Recuperação, Canais e CRM"
          title="Uso Estratégico do Instagram"
          subtitle="Como transformar os vídeos educativos do Dr. Artelho em uma biblioteca de confiança e nutrição comercial pelo WhatsApp."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <p className="text-sm text-[#1A314D] leading-relaxed">
            O perfil do Dr. Artelho no Instagram funciona como uma extensão da credibilidade do
            consultório. Compartilhar conteúdos educativos ajuda o paciente indeciso a compreender
            os sintomas, conhecer a linguagem acolhedora do médico e sentir segurança antes mesmo
            do agendamento. Os conteúdos devem sempre ter{' '}
            <strong>relação direta com a necessidade informada</strong> — jamais envie links
            aleatórios. Depoimentos compartilhados devem ser exclusivamente autênticos, autorizados e
            compatíveis com as normas do CFM.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CopyScriptBox
              label="Convite para acompanhar o Instagram"
              text={`Inclusive, [nome], o Dr. Artelho compartilha diversos conteúdos sobre neurologia no Instagram.\n\nVou deixar o perfil aqui para você acompanhar. Acredito que alguns dos conteúdos possam ser interessantes para você.\n\n[Link do Instagram]`}
              config={config}
            />
            <CopyScriptBox
              label="Compartilhamento personalizado de vídeo"
              text={`Oi, [nome]!\n\nLembrei da nossa conversa e separei um vídeo em que o Dr. Artelho explica um pouco mais sobre [tema].\n\nEspero que esse conteúdo ajude a esclarecer algumas dúvidas.\n\n[Link do vídeo]`}
              config={config}
            />
          </div>

          <div>
            <h3 className="text-base font-bold text-[#08182B] mb-3">
              Modelo de Biblioteca Rápida de Conteúdos (Para Consulta Diária)
            </h3>
            <div className="overflow-x-auto rounded-lg border border-[#DCE4EE]">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#08182B] text-white">
                  <tr>
                    <th className="p-3 font-semibold">Tema Neurológico</th>
                    <th className="p-3 font-semibold">Quando Compartilhar</th>
                    <th className="p-3 font-semibold">Objetivo Estratégico</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4EE]">
                  {CH13_INSTAGRAM_LIBRARY_GUIDE.map((row) => (
                    <tr key={row.tema} className="bg-white">
                      <td className="p-3 font-semibold text-[#08182B]">{row.tema}</td>
                      <td className="p-3 text-[#475E78]">{row.quandoEnviar}</td>
                      <td className="p-3 text-[#1A314D]">{row.objetivo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 13" config={config} />
        </div>
      </section>

      {/* CAPÍTULO 14 */}
      <section id="cap-14" className="space-y-6">
        <ChapterBanner
          number={14}
          part="Parte III · Recuperação, Canais e CRM"
          title="Organização de Contatos e CRM"
          subtitle="Sistema completo de 20 etiquetas no WhatsApp Business, nomenclatura segura pela LGPD, ficha mínima e funil comercial."
        />

        <div className="a4-sheet rounded-xl p-8 md:p-12 space-y-6">
          <CommercialFunnelDiagram />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-[#DCE4EE] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#08182B]">
                Sistema Padronizado de 20 Etiquetas
              </h3>
              <div className="space-y-2.5 text-xs">
                {CH14_CRM_TAGS.map((group) => (
                  <div key={group.group}>
                    <p className="font-semibold text-[#1F5678]">{group.group}</p>
                    <p className="text-[#1A314D] mt-0.5">{group.tags.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-[#DCE4EE] p-5 text-xs space-y-2">
                <h3 className="text-sm font-bold text-[#08182B]">
                  Identificação Provisória Segura (LGPD)
                </h3>
                <p className="text-[#475E78]">
                  Contatos que ainda não informaram o nome devem ser salvos imediatamente para não
                  se perderem, atualizando assim que o nome for dito:
                </p>
                <p className="font-mono-tabular text-[#08182B]">
                  Contato Instagram – 08/12 · Contato Google – 08/12 · Contato indicação – 08/12
                </p>
                <p className="text-[#991B1B] font-semibold">
                  Proibido incluir diagnósticos, sintomas ou dados clínicos no nome salvo do contato.
                </p>
              </div>

              <div className="rounded-lg border border-[#DCE4EE] p-5 text-xs space-y-1.5">
                <h3 className="text-sm font-bold text-[#08182B]">
                  Registro Mínimo de Acompanhamento (CRM)
                </h3>
                <ul className="grid grid-cols-2 gap-1 text-[#1A314D]">
                  <li>• Nome completo</li>
                  <li>• Telefone</li>
                  <li>• Origem do contato</li>
                  <li>• Data do 1º atendimento</li>
                  <li>• Status atual</li>
                  <li>• Última interação</li>
                  <li>• Próxima ação</li>
                  <li>• Data prevista retorno</li>
                  <li>• Responsável</li>
                  <li>• Motivo de não agendamento</li>
                </ul>
                <p className="text-[11px] text-[#475E78] pt-1">
                  Dados clínicos ficam exclusivamente nos sistemas autorizados pela clínica, com
                  acesso restrito conforme LGPD.
                </p>
              </div>
            </div>
          </div>

          <PageFooter pageLabel="Capítulo 14" config={config} />
        </div>
      </section>
    </div>
  );
};
