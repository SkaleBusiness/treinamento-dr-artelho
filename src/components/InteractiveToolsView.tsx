import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Search } from 'lucide-react';
import { CH24_SIMULATIONS } from '../data/simulations';
import { CH25_SCRIPTS_LIBRARY, SCRIPT_CATEGORIES } from '../data/scriptsLibrary';
import { CH28_EXERCISES, CH28_IMPLEMENTATION_PLAN, CH28_QUIZ } from '../data/chapters26to29';
import { ClinicConfig, WeeklyMetrics } from '../types/manual';
import { CopyScriptBox } from './CopyScriptBox';
import { WhatsAppSimulationCard } from './WhatsAppSimulationCard';
import { AppSection } from './TopBar';

interface InteractiveToolsViewProps {
  section: Exclude<AppSection, 'manual'>;
  config: ClinicConfig;
}

const DEFAULT_METRICS: WeeklyMetrics = {
  weekLabel: 'Semana 01 (Segunda a Sexta)',
  totalLeads: 0,
  paidTrafficLeads: 0,
  instagramLeads: 0,
  googleLeads: 0,
  avgFirstResponseMin: 0,
  repliedCount: 0,
  scheduledCount: 0,
  completedCount: 0,
  canceledCount: 0,
  noShowCount: 0,
  cadenceTotal: 0,
  cadenceRecovered: 0,
  rescheduledCount: 0,
  returningPatients: 0,
  mainObjections: '',
  lossReasons: '',
};

export const InteractiveToolsView: React.FC<InteractiveToolsViewProps> = ({ section, config }) => {
  // Scripts filter state
  const [scriptQuery, setScriptQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  // Simulations filter state
  const [outcomeFilter, setOutcomeFilter] = useState<string>('Todas');

  // Checklists & KPIs state (persisted locally)
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('artelho_daily_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [metrics, setMetrics] = useState<WeeklyMetrics>(() => {
    try {
      const saved = localStorage.getItem('artelho_weekly_metrics');
      return saved ? JSON.parse(saved) : DEFAULT_METRICS;
    } catch {
      return DEFAULT_METRICS;
    }
  });

  const [reportCopied, setReportCopied] = useState(false);

  // Quiz & exercises state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [exerciseDrafts, setExerciseDrafts] = useState<Record<number, string>>({});
  const [revealedModel, setRevealedModel] = useState<Record<number, boolean>>({});
  const [planDone, setPlanDone] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('artelho_7day_plan');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const filteredScripts = useMemo(() => {
    const q = scriptQuery.trim().toLowerCase();
    return CH25_SCRIPTS_LIBRARY.filter((item) => {
      const matchCat = selectedCategory === 'Todas' || item.category === selectedCategory;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [scriptQuery, selectedCategory]);

  const filteredSimulations = useMemo(() => {
    if (outcomeFilter === 'Todas') return CH24_SIMULATIONS;
    return CH24_SIMULATIONS.filter((s) => s.outcome === outcomeFilter);
  }, [outcomeFilter]);

  const toggleTask = (key: string) => {
    const next = { ...checkedTasks, [key]: !checkedTasks[key] };
    setCheckedTasks(next);
    localStorage.setItem('artelho_daily_checklist', JSON.stringify(next));
  };

  const updateMetric = (field: keyof WeeklyMetrics, val: string) => {
    const isText = field === 'weekLabel' || field === 'mainObjections' || field === 'lossReasons';
    const next: WeeklyMetrics = {
      ...metrics,
      [field]: isText ? val : Math.max(0, Number(val) || 0),
    };
    setMetrics(next);
    localStorage.setItem('artelho_weekly_metrics', JSON.stringify(next));
  };

  const conversionRate =
    metrics.totalLeads > 0 ? ((metrics.scheduledCount / metrics.totalLeads) * 100).toFixed(1) : '0.0';
  const attendanceRate =
    metrics.scheduledCount > 0
      ? ((metrics.completedCount / metrics.scheduledCount) * 100).toFixed(1)
      : '0.0';
  const recoveryRate =
    metrics.cadenceTotal > 0
      ? ((metrics.cadenceRecovered / metrics.cadenceTotal) * 100).toFixed(1)
      : '0.0';

  const copyWeeklyReport = async () => {
    const text = [
      `RELATÓRIO SEMANAL DE ATENDIMENTO — DR. ARTELHO GUIMARÃES`,
      `Período: ${metrics.weekLabel}`,
      `• Total de novos contatos: ${metrics.totalLeads}`,
      `• Origens — Tráfego pago: ${metrics.paidTrafficLeads} | Instagram: ${metrics.instagramLeads} | Google: ${metrics.googleLeads}`,
      `• Tempo médio de 1ª resposta: ${metrics.avgFirstResponseMin} min`,
      `• Pacientes respondidos: ${metrics.repliedCount}`,
      `• Consultas agendadas: ${metrics.scheduledCount} (Conversão: ${conversionRate}%)`,
      `• Consultas realizadas: ${metrics.completedCount} (Comparecimento: ${attendanceRate}%)`,
      `• Cancelamentos: ${metrics.canceledCount} | Faltas: ${metrics.noShowCount}`,
      `• Cadência — Submetidos: ${metrics.cadenceTotal} | Recuperados: ${metrics.cadenceRecovered} (${recoveryRate}%)`,
      `• Reagendamentos: ${metrics.rescheduledCount} | Retornos ativos: ${metrics.returningPatients}`,
      `• Principais objeções: ${metrics.mainObjections || 'Não informado'}`,
      `• Motivos de perda: ${metrics.lossReasons || 'Não informado'}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setReportCopied(true);
      window.setTimeout(() => setReportCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  if (section === 'scripts') {
    return (
      <div className="max-w-[1100px] mx-auto space-y-6 pb-16">
        <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
                Consulta Rápida · Capítulo 25
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#08182B]">
                Biblioteca de Scripts Prontos ({filteredScripts.length} de {CH25_SCRIPTS_LIBRARY.length})
              </h2>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#647B93] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={scriptQuery}
                onChange={(e) => setScriptQuery(e.target.value)}
                placeholder="Buscar por Unimed, áudio, retorno, valor..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-md border border-[#DCE4EE] focus:outline-none focus:border-[#286B95]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {['Todas', ...SCRIPT_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#08182B] text-white'
                    : 'bg-[#F4F8FC] text-[#475E78] hover:text-[#08182B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredScripts.map((item) => (
            <CopyScriptBox
              key={item.id}
              label={`#${item.number.toString().padStart(2, '0')} · ${item.category} — ${item.title}`}
              meta={item.context}
              isAudio={item.isAudio}
              text={item.text}
              config={config}
            />
          ))}
        </div>

        {filteredScripts.length === 0 && (
          <div className="rounded-xl border border-[#DCE4EE] bg-white p-8 text-center text-sm text-[#475E78]">
            Nenhum script encontrado para "{scriptQuery}". Limpe a busca para visualizar todas as categorias.
          </div>
        )}
      </div>
    );
  }

  if (section === 'simulations') {
    return (
      <div className="max-w-[1100px] mx-auto space-y-6 pb-16">
        <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
              Estúdio de Casos Reais · Capítulo 24
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#08182B]">
              15 Simulações Completas de Atendimento no WhatsApp
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F8FC] rounded-lg">
            {['Todas', 'Agendado', 'Em acompanhamento', 'Encerrado com ética'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setOutcomeFilter(status)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  outcomeFilter === status
                    ? 'bg-white text-[#08182B] shadow-xs'
                    : 'text-[#475E78] hover:text-[#08182B]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {filteredSimulations.map((sim) => (
            <WhatsAppSimulationCard key={sim.id} sim={sim} config={config} />
          ))}
        </div>
      </div>
    );
  }

  if (section === 'operations') {
    const checklistGroups = [
      {
        title: 'Início do Expediente',
        items: [
          'Verificar novas mensagens recebidas',
          'Responder contatos enviados fora do horário',
          'Revisar ligações não atendidas',
          'Conferir agenda do dia e confirmações',
          'Revisar contatos pendentes e cadências do dia',
        ],
      },
      {
        title: 'Durante o Expediente',
        items: [
          'Priorizar novos contatos (meta até 5 minutos)',
          'Responder pacientes ativos com agilidade',
          'Atualizar etiquetas e registros no WhatsApp/CRM',
          'Executar retornos e compartilhamento de conteúdos',
          'Encaminhar demandas clínicas ao protocolo médico',
        ],
      },
      {
        title: 'Final do Expediente',
        items: [
          'Revisar conversas em aberto sem próximo passo',
          'Confirmar todas as consultas do próximo dia útil',
          'Registrar motivos de não conversão e status finais',
          'Acionar recuperação de cancelamentos e faltas do dia',
          'Lançar indicadores numéricos diários',
        ],
      },
    ];

    return (
      <div className="max-w-[1100px] mx-auto space-y-6 pb-16">
        {/* Interactive Daily Checklist */}
        <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE4EE] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
                Execução Diária · Capítulo 22
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#08182B]">
                Checklist Operacional Interativo
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setCheckedTasks({});
                localStorage.removeItem('artelho_daily_checklist');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#475E78] hover:text-[#08182B] border border-[#DCE4EE] rounded-md cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Zerar dia</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {checklistGroups.map((grp) => (
              <div key={grp.title} className="rounded-lg border border-[#DCE4EE] bg-[#F8FBFE] p-4 space-y-2.5">
                <h3 className="text-sm font-bold text-[#08182B]">{grp.title}</h3>
                <div className="space-y-2">
                  {grp.items.map((task) => {
                    const key = `${grp.title}:${task}`;
                    const checked = Boolean(checkedTasks[key]);
                    return (
                      <label key={key} className="flex items-start gap-2.5 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTask(key)}
                          className="mt-0.5 rounded border-[#B9CDE0] text-[#08182B]"
                        />
                        <span className={checked ? 'line-through text-[#647B93]' : 'text-[#1A314D]'}>
                          {task}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Weekly Report for Skale Marketing */}
        <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE4EE] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
                Acompanhamento Semanal · Capítulo 23
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#08182B]">
                Painel de Indicadores para Skale Marketing
              </h2>
            </div>
            <button
              type="button"
              onClick={copyWeeklyReport}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#08182B] hover:bg-[#1F5678] rounded-md transition-colors cursor-pointer"
            >
              {reportCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{reportCopied ? 'Relatório copiado!' : 'Copiar Relatório Semanal'}</span>
            </button>
          </div>

          {/* Calculated KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg bg-[#08182B] text-white p-4">
              <p className="text-xs text-[#93C5FD]">Taxa de Conversão (Agendamentos)</p>
              <p className="font-mono-tabular text-2xl font-bold mt-1">{conversionRate}%</p>
              <p className="text-[11px] text-[#B9CDE0] mt-1">
                {metrics.scheduledCount} agendadas ÷ {metrics.totalLeads} contatos
              </p>
            </div>
            <div className="rounded-lg bg-[#08182B] text-white p-4">
              <p className="text-xs text-[#93C5FD]">Taxa de Comparecimento</p>
              <p className="font-mono-tabular text-2xl font-bold mt-1">{attendanceRate}%</p>
              <p className="text-[11px] text-[#B9CDE0] mt-1">
                {metrics.completedCount} realizadas ÷ {metrics.scheduledCount} agendadas
              </p>
            </div>
            <div className="rounded-lg bg-[#08182B] text-white p-4">
              <p className="text-xs text-[#93C5FD]">Taxa de Recuperação (Cadência)</p>
              <p className="font-mono-tabular text-2xl font-bold mt-1">{recoveryRate}%</p>
              <p className="text-[11px] text-[#B9CDE0] mt-1">
                {metrics.cadenceRecovered} recuperados ÷ {metrics.cadenceTotal} em cadência
              </p>
            </div>
          </div>

          {/* Form Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <label className="space-y-1 sm:col-span-2">
              <span className="font-semibold text-[#08182B]">Período da semana</span>
              <input
                type="text"
                value={metrics.weekLabel}
                onChange={(e) => updateMetric('weekLabel', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Total de novos contatos</span>
              <input
                type="number"
                value={metrics.totalLeads}
                onChange={(e) => updateMetric('totalLeads', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Tempo médio 1ª resposta (min)</span>
              <input
                type="number"
                value={metrics.avgFirstResponseMin}
                onChange={(e) => updateMetric('avgFirstResponseMin', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Contatos Tráfego Pago</span>
              <input
                type="number"
                value={metrics.paidTrafficLeads}
                onChange={(e) => updateMetric('paidTrafficLeads', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Contatos Instagram</span>
              <input
                type="number"
                value={metrics.instagramLeads}
                onChange={(e) => updateMetric('instagramLeads', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Contatos Google</span>
              <input
                type="number"
                value={metrics.googleLeads}
                onChange={(e) => updateMetric('googleLeads', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Pacientes respondidos</span>
              <input
                type="number"
                value={metrics.repliedCount}
                onChange={(e) => updateMetric('repliedCount', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Consultas agendadas</span>
              <input
                type="number"
                value={metrics.scheduledCount}
                onChange={(e) => updateMetric('scheduledCount', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Consultas realizadas</span>
              <input
                type="number"
                value={metrics.completedCount}
                onChange={(e) => updateMetric('completedCount', e.target.value)}
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2 font-mono-tabular"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Cancelamentos / Faltas</span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  aria-label="Cancelamentos"
                  value={metrics.canceledCount}
                  onChange={(e) => updateMetric('canceledCount', e.target.value)}
                  className="w-full rounded-md border border-[#DCE4EE] px-2 py-2 font-mono-tabular"
                />
                <input
                  type="number"
                  aria-label="Faltas"
                  value={metrics.noShowCount}
                  onChange={(e) => updateMetric('noShowCount', e.target.value)}
                  className="w-full rounded-md border border-[#DCE4EE] px-2 py-2 font-mono-tabular"
                />
              </div>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[#08182B]">Cadência (Total / Recuperados)</span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  aria-label="Submetidos à cadência"
                  value={metrics.cadenceTotal}
                  onChange={(e) => updateMetric('cadenceTotal', e.target.value)}
                  className="w-full rounded-md border border-[#DCE4EE] px-2 py-2 font-mono-tabular"
                />
                <input
                  type="number"
                  aria-label="Recuperados na cadência"
                  value={metrics.cadenceRecovered}
                  onChange={(e) => updateMetric('cadenceRecovered', e.target.value)}
                  className="w-full rounded-md border border-[#DCE4EE] px-2 py-2 font-mono-tabular"
                />
              </div>
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="font-semibold text-[#08182B]">Principais objeções observadas</span>
              <input
                type="text"
                value={metrics.mainObjections}
                onChange={(e) => updateMetric('mainObjections', e.target.value)}
                placeholder="Ex.: Unimed sem reembolso, valor, distância..."
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2"
              />
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="font-semibold text-[#08182B]">Principais motivos de perda</span>
              <input
                type="text"
                value={metrics.lossReasons}
                onChange={(e) => updateMetric('lossReasons', e.target.value)}
                placeholder="Ex.: Só atende pelo convênio, silêncio após D7..."
                className="w-full rounded-md border border-[#DCE4EE] px-3 py-2"
              />
            </label>
          </div>
        </div>
      </div>
    );
  }

  // section === 'assessment'
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = CH28_QUIZ.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  return (
    <div className="max-w-[1100px] mx-auto space-y-6 pb-16">
      <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5678]">
            Certificação Interna · Capítulo 28
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#08182B]">
            Avaliação Interativa do Treinamento &amp; Plano de 7 Dias
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono-tabular text-xs font-semibold text-[#08182B]">
            Acertos: {correctCount}/{CH28_QUIZ.length} ({answeredCount} respondidas)
          </span>
          <button
            type="button"
            onClick={() => setQuizAnswers({})}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#475E78] border border-[#DCE4EE] rounded-md cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Refazer</span>
          </button>
        </div>
      </div>

      {/* 20 Interactive Questions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CH28_QUIZ.map((q) => {
          const chosen = quizAnswers[q.id];
          const isAnswered = chosen !== undefined;
          return (
            <div
              key={q.id}
              className="rounded-xl border border-[#DCE4EE] bg-white p-5 space-y-3 text-xs"
            >
              <p className="font-bold text-[#08182B]">
                {q.id.toString().padStart(2, '0')}. {q.question}
              </p>
              <div className="space-y-1.5">
                {q.options.map((opt, idx) => {
                  const isSelected = chosen === idx;
                  const isRight = idx === q.correctIndex;
                  let cls = 'border-[#DCE4EE] bg-white text-[#1A314D] hover:bg-[#F4F8FC]';
                  if (isAnswered) {
                    if (isRight) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                    else if (isSelected) cls = 'border-red-500 bg-red-50 text-red-950';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`w-full text-left p-2.5 rounded-md border transition-colors cursor-pointer ${cls}`}
                    >
                      {['A', 'B', 'C', 'D'][idx]}) {opt}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <p className="pt-2 border-t border-[#EBF1F7] text-[11px] text-[#1F5678]">
                  <strong>Comentário:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* 5 Practical Exercises */}
      <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 space-y-4">
        <h3 className="font-display text-xl font-semibold text-[#08182B]">
          Exercícios Práticos de Simulação Escrita (5 Situações Reais)
        </h3>
        <div className="space-y-4">
          {CH28_EXERCISES.map((ex) => (
            <div key={ex.id} className="rounded-lg border border-[#DCE4EE] p-4 space-y-3 text-xs">
              <p className="font-bold text-[#08182B]">
                Exercício {ex.id}: {ex.prompt}
              </p>
              <textarea
                rows={4}
                value={exerciseDrafts[ex.id] || ''}
                onChange={(e) => setExerciseDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                placeholder="Escreva aqui como você responderia ao paciente no WhatsApp..."
                className="w-full rounded-md border border-[#DCE4EE] p-3 text-xs text-[#0F2540] focus:outline-none focus:border-[#286B95]"
              />
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedModel((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                  }
                  className="px-3 py-1.5 text-xs font-semibold text-[#1F5678] bg-[#F4F8FC] border border-[#DCE4EE] rounded-md cursor-pointer"
                >
                  {revealedModel[ex.id] ? 'Ocultar gabarito comentado' : 'Conferir resposta modelo e critérios'}
                </button>
              </div>
              {revealedModel[ex.id] && (
                <div className="rounded-md bg-[#F4F8FC] border border-[#DCE4EE] p-4 space-y-2">
                  <p className="font-semibold text-[#08182B]">Critérios obrigatórios:</p>
                  <ul className="space-y-0.5 text-[#475E78]">
                    {ex.criteria.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                  <p className="font-semibold text-[#08182B] pt-2">Resposta Modelo:</p>
                  <p className="text-[#1A314D] whitespace-pre-line">{ex.modelAnswer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Implementation Tracker */}
      <div className="rounded-xl border border-[#DCE4EE] bg-white p-6 space-y-4">
        <h3 className="font-display text-xl font-semibold text-[#08182B]">
          Acompanhamento de Implantação em 7 Dias
        </h3>
        <div className="space-y-2.5 text-xs">
          {CH28_IMPLEMENTATION_PLAN.map((step) => {
            const done = Boolean(planDone[step.day]);
            return (
              <label
                key={step.day}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-[#DCE4EE] hover:bg-[#F8FBFE] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => {
                    const next = { ...planDone, [step.day]: !done };
                    setPlanDone(next);
                    localStorage.setItem('artelho_7day_plan', JSON.stringify(next));
                  }}
                  className="mt-1"
                />
                <div>
                  <p className={`font-bold ${done ? 'line-through text-[#647B93]' : 'text-[#08182B]'}`}>
                    {step.day}
                  </p>
                  <p className="text-[#1A314D] mt-0.5">{step.focus}</p>
                  <p className="text-[#475E78] mt-0.5">
                    <strong>Prática:</strong> {step.practice}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
