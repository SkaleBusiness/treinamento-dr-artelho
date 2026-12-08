export interface ClinicConfig {
  secretariaNome: string;
  valorConsulta: string;
  condicoesParcelamento: string;
  politicaRetorno: string;
  horariosAtendimento: string;
  enderecoClinica: string;
  telefoneClinica: string;
  crmRqe: string;
  linkInstagram: string;
  linkGoogleAvaliacao: string;
}

export interface ChapterMeta {
  id: number;
  slug: string;
  title: string;
  part: string;
  summary: string;
  pageRef: string;
}

export interface BadVsGoodExample {
  id: number;
  scenario: string;
  patientMessage: string;
  inadequateReply: string;
  humanizedReply: string;
  whyItFails: string;
}

export interface ClinicalScript {
  id: string;
  condition: string;
  focusArea: string;
  script: string;
  strategicNote: string;
}

export interface ObjectionScript {
  id: string;
  title: string;
  patientSays: string;
  recommendedReply: string;
  commercialGoal: string;
  continueOpportunity: boolean;
}

export interface CadenceDay {
  day: string;
  title: string;
  objective: string;
  channel: string;
  message: string;
  secretaryAction: string;
  stopCondition: string;
  contactStatus: string;
}

export interface AlternativeCadence {
  id: string;
  scenario: string;
  trigger: string;
  steps: { timing: string; action: string; script: string }[];
  rule: string;
}

export interface AudioScriptItem {
  id: string;
  situation: string;
  duration: string;
  toneOfVoice: string;
  script: string;
  usageTip: string;
}

export interface WhatsAppMessage {
  sender: 'paciente' | 'secretaria' | 'sistema';
  type?: 'texto' | 'audio';
  duration?: string;
  time: string;
  text: string;
}

export interface SimulationCase {
  id: number;
  title: string;
  outcome: 'Agendado' | 'Em acompanhamento' | 'Encerrado com ética';
  context: string;
  origin: string;
  patientNeed: string;
  initialResponse: string;
  audioScript: string;
  consultativeQuestions: string[];
  valueGeneration: string;
  objection: string;
  objectionHandling: string;
  nextStep: string;
  closing: string;
  strategyExplanation: string;
  thread: WhatsAppMessage[];
}

export interface LibraryScript {
  id: string;
  number: number;
  category: string;
  title: string;
  context: string;
  text: string;
  isAudio?: boolean;
}

export interface ErrorCorrection {
  number: number;
  errorTitle: string;
  whatHappens: string;
  experienceImpact: string;
  conversionImpact: string;
  correction: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticalExercise {
  id: number;
  prompt: string;
  criteria: string[];
  modelAnswer: string;
}

export interface WeeklyMetrics {
  weekLabel: string;
  totalLeads: number;
  paidTrafficLeads: number;
  instagramLeads: number;
  googleLeads: number;
  avgFirstResponseMin: number;
  repliedCount: number;
  scheduledCount: number;
  completedCount: number;
  canceledCount: number;
  noShowCount: number;
  cadenceTotal: number;
  cadenceRecovered: number;
  rescheduledCount: number;
  returningPatients: number;
  mainObjections: string;
  lossReasons: string;
}
