import { ChapterMeta, ClinicConfig } from '../types/manual';

export const DEFAULT_CLINIC_CONFIG: ClinicConfig = {
  secretariaNome: '[nome da secretária]',
  valorConsulta: '[valor a confirmar pela clínica]',
  condicoesParcelamento: '[condições de parcelamento a confirmar pela clínica]',
  politicaRetorno: '[política de retorno a confirmar pela clínica]',
  horariosAtendimento: '[horários de funcionamento a confirmar pela clínica]',
  enderecoClinica: 'Centro Clínico VivStar – Rio Verde/GO [endereço completo confirmado pela clínica]',
  telefoneClinica: '[telefone da clínica]',
  crmRqe: '[CRM-GO / RQE confirmados pelo médico]',
  linkInstagram: '[Link do Instagram]',
  linkGoogleAvaliacao: '[Link de avaliação no Google]',
};

export function interpolateScript(text: string, config: ClinicConfig): string {
  return text
    .replaceAll('[nome da secretária]', config.secretariaNome || '[nome da secretária]')
    .replaceAll('[secretária]', config.secretariaNome || '[nome da secretária]')
    .replaceAll('[valor]', config.valorConsulta || '[valor a confirmar pela clínica]')
    .replaceAll(
      '[condições de parcelamento]',
      config.condicoesParcelamento || '[condições a confirmar pela clínica]'
    )
    .replaceAll(
      '[política de retorno]',
      config.politicaRetorno || '[política de retorno a confirmar pela clínica]'
    )
    .replaceAll(
      '[Endereço confirmado pela clínica]',
      config.enderecoClinica || '[Endereço confirmado pela clínica]'
    )
    .replaceAll('[Link do Instagram]', config.linkInstagram || '[Link do Instagram]')
    .replaceAll('[Link de avaliação]', config.linkGoogleAvaliacao || '[Link de avaliação]');
}

export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 1,
    slug: 'cap-1',
    title: 'A Secretária como Parte Fundamental da Experiência do Paciente',
    part: 'Parte I · Fundamentos e Mentalidade',
    summary: 'O papel estratégico da secretária como primeiro contato clínico, percepção de valor e acolhimento neurológico.',
    pageRef: '04',
  },
  {
    id: 2,
    slug: 'cap-2',
    title: 'Os Princípios Inegociáveis do Atendimento',
    part: 'Parte I · Fundamentos e Mentalidade',
    summary: '23 regras de ouro da comunicação humanizada e 15 comparativos práticos entre respostas frias e condução consultiva.',
    pageRef: '06',
  },
  {
    id: 3,
    slug: 'cap-3',
    title: 'Entendendo o Paciente que Vem do Tráfego Pago',
    part: 'Parte I · Fundamentos e Mentalidade',
    summary: 'Comportamento do lead de Instagram, Facebook e Google, temperatura de intenção e proteção do investimento.',
    pageRef: '10',
  },
  {
    id: 4,
    slug: 'cap-4',
    title: 'Velocidade de Resposta',
    part: 'Parte I · Fundamentos e Mentalidade',
    summary: 'Meta de 5 minutos, protocolos por turno e canal, e mensagens acolhedoras de ausência.',
    pageRef: '12',
  },
  {
    id: 5,
    slug: 'cap-5',
    title: 'Fluxo Ideal do Primeiro Atendimento',
    part: 'Parte II · Condução Comercial e Clínica',
    summary: 'Fluxograma de 13 etapas, roteiro inicial texto + áudio (15–25s) e variações por canal de origem.',
    pageRef: '14',
  },
  {
    id: 6,
    slug: 'cap-6',
    title: 'Entender a Necessidade Antes de Apresentar a Consulta',
    part: 'Parte II · Condução Comercial e Clínica',
    summary: 'Escuta ativa, perguntas consultivas, 10 roteiros por condição neurológica e protocolo de urgência (SAMU 192).',
    pageRef: '17',
  },
  {
    id: 7,
    slug: 'cap-7',
    title: 'Como Gerar Valor Antes de Apresentar o Preço',
    part: 'Parte II · Condução Comercial e Clínica',
    summary: 'Diferença entre preço e valor percebido, atributos reais da consulta e regra de transparência.',
    pageRef: '21',
  },
  {
    id: 8,
    slug: 'cap-8',
    title: 'Como Contornar a Objeção do Convênio',
    part: 'Parte II · Condução Comercial e Clínica',
    summary: 'Estratégia completa para Unimed e planos de saúde, reembolso, cartão e 10 cenários práticos.',
    pageRef: '23',
  },
  {
    id: 9,
    slug: 'cap-9',
    title: 'Apresentação do Valor e Formas de Pagamento',
    part: 'Parte II · Condução Comercial e Clínica',
    summary: 'Postura de segurança ao informar investimento, parcelamento, toxina botulínica e 10 objeções financeiras.',
    pageRef: '27',
  },
  {
    id: 10,
    slug: 'cap-10',
    title: 'Técnicas de Condução para o Agendamento',
    part: 'Parte II · Condução Comercial e Clínica',
    summary: 'Fechamento consultivo com duas opções, preferência de período, escassez verdadeira e 10 exemplos.',
    pageRef: '30',
  },
  {
    id: 11,
    slug: 'cap-11',
    title: 'Fluxo de Cadência Comercial de Sete Dias',
    part: 'Parte III · Recuperação, Canais e CRM',
    summary: 'Matriz dia a dia (D1–D7), regras de interrupção ética e 7 cadências alternativas por objeção.',
    pageRef: '32',
  },
  {
    id: 12,
    slug: 'cap-12',
    title: 'Utilização de Áudios no WhatsApp',
    part: 'Parte III · Recuperação, Canais e CRM',
    summary: 'Boas práticas de gravação, restrições para dados objetivos e 11 roteiros com duração e tom de voz.',
    pageRef: '37',
  },
  {
    id: 13,
    slug: 'cap-13',
    title: 'Uso Estratégico do Instagram',
    part: 'Parte III · Recuperação, Canais e CRM',
    summary: 'Autoridade educativa no funil comercial e organização da biblioteca de conteúdos por tema neurológico.',
    pageRef: '40',
  },
  {
    id: 14,
    slug: 'cap-14',
    title: 'Organização de Contatos e CRM',
    part: 'Parte III · Recuperação, Canais e CRM',
    summary: 'Sistema com 20 etiquetas, nomenclatura provisória segura (LGPD), ficha mínima e funil comercial.',
    pageRef: '42',
  },
  {
    id: 15,
    slug: 'cap-15',
    title: 'Agendamento e Confirmação de Consultas',
    part: 'Parte IV · Jornada do Paciente e Pós-Consulta',
    summary: 'Protocolo completo do aceite à chegada na clínica, confirmações D-1 e 9 situações logísticas.',
    pageRef: '45',
  },
  {
    id: 16,
    slug: 'cap-16',
    title: 'Recuperação de Cancelamentos e Faltas',
    part: 'Parte IV · Jornada do Paciente e Pós-Consulta',
    summary: 'Abordagem acolhedora sem culpa, lembretes autorizados e recuperação de agenda.',
    pageRef: '48',
  },
  {
    id: 17,
    slug: 'cap-17',
    title: 'Atendimento de Pacientes que Já Realizam Acompanhamento',
    part: 'Parte IV · Jornada do Paciente e Pós-Consulta',
    summary: '11 demandas de pacientes ativos, fluxo administrativo vs clínico e limites da secretária.',
    pageRef: '50',
  },
  {
    id: 18,
    slug: 'cap-18',
    title: 'Pós-Consulta e Experiência do Paciente',
    part: 'Parte IV · Jornada do Paciente e Pós-Consulta',
    summary: 'Agradecimento, pesquisa de experiência, convite ético ao Google e gestão de feedbacks negativos.',
    pageRef: '53',
  },
  {
    id: 19,
    slug: 'cap-19',
    title: 'Como Encerrar Corretamente uma Conversa',
    part: 'Parte IV · Jornada do Paciente e Pós-Consulta',
    summary: 'Padrão de encerramento cordial sem prolongamento artificial.',
    pageRef: '55',
  },
  {
    id: 20,
    slug: 'cap-20',
    title: 'Atendimento de Pacientes Difíceis e Situações Delicadas',
    part: 'Parte V · Comunicação Avançada e Operação',
    summary: 'Comunicação Não Violenta (CNV) e roteiros para 15 perfis desafiadores ou emocionalmente sensíveis.',
    pageRef: '56',
  },
  {
    id: 21,
    slug: 'cap-21',
    title: 'Atendimento Telefônico e Presencial',
    part: 'Parte V · Comunicação Avançada e Operação',
    summary: 'Roteiro de ligação em 9 passos, retorno de chamadas perdidas e acessibilidade na recepção VivStar.',
    pageRef: '60',
  },
  {
    id: 22,
    slug: 'cap-22',
    title: 'Rotina Operacional Diária da Secretária',
    part: 'Parte V · Comunicação Avançada e Operação',
    summary: 'Checklists práticos de início, durante e fim de expediente, além do controle semanal.',
    pageRef: '62',
  },
  {
    id: 23,
    slug: 'cap-23',
    title: 'Indicadores Comerciais e Acompanhamento de Resultados',
    part: 'Parte V · Comunicação Avançada e Operação',
    summary: '17 KPIs, fórmulas exatas e relatório semanal para alinhamento com a Skale Marketing.',
    pageRef: '64',
  },
  {
    id: 24,
    slug: 'cap-24',
    title: 'Simulações Completas de Atendimento',
    part: 'Parte VI · Prática Aplicada e Biblioteca',
    summary: '15 casos reais de WhatsApp ponta a ponta, incluindo aprovações, objeções e encerramentos éticos.',
    pageRef: '67',
  },
  {
    id: 25,
    slug: 'cap-25',
    title: 'Biblioteca de Scripts Prontos',
    part: 'Parte VI · Prática Aplicada e Biblioteca',
    summary: '64 mensagens prontas organizadas em 28 categorias operacionais para adaptação e uso imediato.',
    pageRef: '77',
  },
  {
    id: 26,
    slug: 'cap-26',
    title: 'Erros que Fazem a Clínica Perder Pacientes',
    part: 'Parte VII · Governança, Ética e Implantação',
    summary: '25 falhas comerciais críticas, impacto na percepção/conversão e correção imediata.',
    pageRef: '85',
  },
  {
    id: 27,
    slug: 'cap-27',
    title: 'Ética, Privacidade e Segurança no Atendimento Médico',
    part: 'Parte VII · Governança, Ética e Implantação',
    summary: 'Conformidade com LGPD, Resolução CFM nº 2.336/2023, 13 proibições e protocolo de emergência.',
    pageRef: '89',
  },
  {
    id: 28,
    slug: 'cap-28',
    title: 'Avaliação do Treinamento e Plano de Implantação',
    part: 'Parte VII · Governança, Ética e Implantação',
    summary: '20 questões de múltipla escolha, 5 exercícios práticos, gabarito comentado e implantação em 7 dias.',
    pageRef: '92',
  },
  {
    id: 29,
    slug: 'cap-29',
    title: 'Guia Rápido para Consulta Diária',
    part: 'Parte VII · Governança, Ética e Implantação',
    summary: 'Lâmina executiva imprimível para manter ao lado do computador durante os atendimentos.',
    pageRef: '97',
  },
];
