import { BadVsGoodExample, ClinicalScript, ObjectionScript } from '../types/manual';

export const CH1_BAD_SERVICE_IMPACTS = [
  {
    area: 'Percepção de qualidade da consulta',
    detail:
      'O paciente julga o rigor clínico do médico pela organização, clareza e cuidado demonstrados já na primeira mensagem.',
  },
  {
    area: 'Confiança no médico',
    detail:
      'Em neurologia, o paciente chega frequentemente apreensivo. Uma recepção fria transfere insegurança diretamente para a figura do especialista.',
  },
  {
    area: 'Decisão de agendamento',
    detail:
      'Respostas secas diante de dúvidas sobre convênio ou valor fazem o paciente abandonar a conversa antes mesmo de compreender como funciona a consulta.',
  },
  {
    area: 'Retorno sobre o marketing',
    detail:
      'Cada contato originado por anúncios pagos teve custo financeiro para a clínica. Deixar o lead esfriar desperdiça verba de tráfego pago.',
  },
  {
    area: 'Reputação da clínica',
    detail:
      'Comentários sobre demora, frieza ou falta de atenção no WhatsApp e na recepção afetam avaliações no Google e a imagem no Centro Clínico VivStar.',
  },
  {
    area: 'Relacionamento contínuo',
    detail:
      'Pacientes com doenças crônicas (como Parkinson, distonias ou enxaqueca) permanecem anos em acompanhamento quando se sentem acolhidos pela equipe.',
  },
  {
    area: 'Indicações espontâneas',
    detail:
      'Familiares satisfeitos com o acolhimento da secretária tornam-se promotores naturais do consultório em Rio Verde e região.',
  },
];

export const CH2_PRINCIPLES = [
  {
    num: '01',
    rule: 'Nunca responder de maneira fria, seca ou mecânica',
    why: 'Frases isoladas comunicam pressa ou desinteresse. Acolhimento gera segurança imediata.',
  },
  {
    num: '02',
    rule: 'Nunca tratar o paciente como apenas mais um contato',
    why: 'Cada conversa envolve uma dor real, uma dúvida familiar ou um sintoma que limita a rotina.',
  },
  {
    num: '03',
    rule: 'Demonstrar interesse verdadeiro pela necessidade apresentada',
    why: 'Perguntar e ouvir antes de enviar tabela de preços transforma um pedido de orçamento em atendimento consultivo.',
  },
  {
    num: '04',
    rule: 'Utilizar o nome do paciente naturalmente',
    why: 'Ouvir ou ler o próprio nome ativa atenção e proximidade sem soar artificial.',
  },
  {
    num: '05',
    rule: 'Personalizar as mensagens',
    why: 'Adaptar cada texto ao contexto informado (paciente ou familiar, sintoma citado, cidade) prova escuta ativa.',
  },
  {
    num: '06',
    rule: 'Evitar textos excessivamente longos',
    why: 'Blocos gigantes no WhatsApp intimidam a leitura. Divida em parágrafos curtos e respiráveis.',
  },
  {
    num: '07',
    rule: 'Não enviar respostas automáticas sem adaptação',
    why: 'Mensagens de ausência são úteis fora do expediente, mas jamais substituem a resposta humana personalizada.',
  },
  {
    num: '08',
    rule: 'Não utilizar termos excessivamente técnicos',
    why: 'Traduza termos médicos quando necessário; fale de forma clara, acessível e respeitosa.',
  },
  {
    num: '09',
    rule: 'Priorizar "você" em vez de "senhor" ou "senhora"',
    why: 'Transmite proximidade respeitosa e contemporânea. Só utilize "senhor/senhora" se o próprio paciente demonstrar preferência.',
  },
  {
    num: '10',
    rule: 'Evitar abreviações inadequadas',
    why: 'Nunca escreva "vc", "pq", "tb", "blz", "ok" seco ou "obg". Escreva por extenso com elegância.',
  },
  {
    num: '11',
    rule: 'Manter uma escrita profissional e correta',
    why: 'Ortografia e pontuação corretas refletem o padrão técnico do consultório do Dr. Artelho Guimarães.',
  },
  {
    num: '12',
    rule: 'Utilizar emojis com moderação',
    why: 'No máximo 1 emoji discreto em momentos oportunos, mantendo sempre a sobriedade médica.',
  },
  {
    num: '13',
    rule: 'Não discutir com pacientes',
    why: 'Diante de irritação, acolha o sentimento, mantenha calma e direcione para solução objetiva.',
  },
  {
    num: '14',
    rule: 'Não criticar outros profissionais',
    why: 'Ética médica exige respeito absoluto a colegas e serviços anteriores relatados pelo paciente.',
  },
  {
    num: '15',
    rule: 'Não desvalorizar atendimentos realizados por convênios',
    why: 'Jamais ataque planos de saúde; apenas apresente com clareza a proposta de atendimento particular individualizado.',
  },
  {
    num: '16',
    rule: 'Não prometer resultados médicos',
    why: 'Cada organismo responde de forma única e a medicina é atividade de meio, não de fim (CFM).',
  },
  {
    num: '17',
    rule: 'Não diagnosticar doenças pelo WhatsApp',
    why: 'Mesmo diante de sintomas claros, apenas o médico em consulta pode investigar e diagnosticar.',
  },
  {
    num: '18',
    rule: 'Não realizar orientações médicas sem autorização',
    why: 'Dúvidas clínicas, exames e ajustes de medicação devem seguir estritamente o fluxo médico autorizado.',
  },
  {
    num: '19',
    rule: 'Respeitar a privacidade e os dados dos pacientes (LGPD)',
    why: 'Dados clínicos são sensíveis. Nunca exponha nomes, sintomas ou conversas de terceiros.',
  },
  {
    num: '20',
    rule: 'Sempre orientar o próximo passo da conversa',
    why: 'Toda resposta da clínica deve terminar conduzindo com leveza para uma pergunta ou escolha clara.',
  },
  {
    num: '21',
    rule: 'Nunca encerrar um atendimento de forma abrupta',
    why: 'Mesmo quando o paciente não agenda agora, a porta deve permanecer aberta com cordialidade.',
  },
  {
    num: '22',
    rule: 'Responder com agradecimento ou acolhimento sempre que apropriado',
    why: 'Reconhecer o contato e agradecer a confiança reforça a percepção de cuidado humano.',
  },
  {
    num: '23',
    rule: 'Respeitar quando o paciente não desejar continuar recebendo mensagens',
    why: 'Se houver recusa explícita, agradeça, interrompa a cadência imediatamente e marque a etiqueta correspondente.',
  },
];

export const CH2_ISOLATED_WORDS_EXPLANATION = [
  {
    word: '"Sim" / "Não"',
    perception: 'Soa como impaciência ou resposta automática sem vontade de ajudar.',
    fix: 'Sempre contextualize a resposta e emende uma pergunta consultiva.',
  },
  {
    word: '"Só particular"',
    perception: 'Parece uma barreira seca que encerra a conversa na hora.',
    fix: 'Informe a modalidade particular com acolhimento, mencione recibo para reembolso e investigue a necessidade.',
  },
  {
    word: '"Não atendemos"',
    perception: 'Transmite rejeição imediata sem alternativa.',
    fix: 'Explique que o atendimento é particular e convide a entender o caso.',
  },
  {
    word: '"Disponha" / "Ok"',
    perception: 'Encerra a interação de modo burocrático e frio.',
    fix: 'Agradeça pelo contato usando o nome do paciente e reafirme disponibilidade.',
  },
  {
    word: '"Agendado"',
    perception: 'Não gera segurança nem reforça dados essenciais (data, local, preparo).',
    fix: 'Envie confirmação completa com data, horário, Centro Clínico VivStar e orientações práticas.',
  },
];

export const CH2_COMPARATIVE_EXAMPLES: BadVsGoodExample[] = [
  {
    id: 1,
    scenario: 'Pergunta sobre convênio (Unimed)',
    patientMessage: 'Vocês atendem pela Unimed?',
    inadequateReply: 'Não. Só particular.',
    humanizedReply:
      'Olá, Maria! Tudo bem?\n\nO atendimento do Dr. Artelho é exclusivamente particular, mas quero entender melhor o que você está precisando para conseguir te orientar da melhor forma.\n\nVocê está buscando uma avaliação neurológica para você ou para algum familiar?',
    whyItFails: 'A resposta seca encerra o diálogo na hora e impede que a paciente conheça a possibilidade de reembolso ou o valor da consulta.',
  },
  {
    id: 2,
    scenario: 'Pedido direto de preço sem contexto',
    patientMessage: 'Qual o valor da consulta?',
    inadequateReply: 'R$ XXX. Vai querer marcar?',
    humanizedReply:
      'Olá, João! Tudo bem? Que bom receber seu contato!\n\nO valor da consulta particular com o Dr. Artelho é de R$ [valor], com opção de pagamento por cartão.\n\nPara eu te orientar direitinho sobre como funciona o atendimento, você está buscando avaliação para você ou para algum familiar?',
    whyItFails: 'Informar preço isolado faz o paciente decidir apenas pelo número, sem perceber o cuidado individualizado.',
  },
  {
    id: 3,
    scenario: 'Primeiro contato vindo de anúncio',
    patientMessage: 'Oi, vi o anúncio no Instagram e queria informações.',
    inadequateReply: 'Bom dia. A consulta é particular no valor X. Temos horário sexta.',
    humanizedReply:
      'Olá, Ana! Tudo bem? Que bom receber seu contato!\n\nMeu nome é [nome da secretária], faço parte da equipe de atendimento do Dr. Artelho Guimarães, neurologista, e vou te auxiliar por aqui.\n\n(Seguido de áudio curto de 15–25s acolhendo e perguntando para quem é o atendimento.)',
    whyItFails: 'Despeja informações comerciais antes de criar vínculo ou descobrir qual é a queixa neurológica.',
  },
  {
    id: 4,
    scenario: 'Paciente relata tremor nas mãos',
    patientMessage: 'Estou com tremor nas mãos e queria passar no neuro.',
    inadequateReply: 'Certo. Temos vaga terça às 14h.',
    humanizedReply:
      'Entendi, Carlos. Imagino o quanto esses tremores podem estar incomodando sua rotina.\n\nO Dr. Artelho possui atuação voltada aos distúrbios do movimento, incluindo a avaliação de pacientes com tremores.\n\nPosso te explicar como funciona a consulta e verificar os melhores horários para você?',
    whyItFails: 'Ignora a angústia do sintoma e perde a oportunidade de destacar a pertinência da atuação médica.',
  },
  {
    id: 5,
    scenario: 'Familiar buscando atendimento para mãe com Parkinson',
    patientMessage: 'Minha mãe tem Parkinson e precisava de um médico.',
    inadequateReply: 'Ok, qual o nome dela e CPF para cadastro?',
    humanizedReply:
      'Entendi, Luciana. Que bom que você está buscando esse cuidado para sua mãe.\n\nO Dr. Artelho realiza atendimento e acompanhamento de pacientes com Doença de Parkinson, avaliando individualmente as necessidades de cada caso.\n\nEla já faz acompanhamento neurológico ou vocês estão buscando uma nova avaliação?',
    whyItFails: 'Pular direto para burocracia cadastral reduz a confiança de um familiar sobrecarregado.',
  },
  {
    id: 6,
    scenario: 'Paciente pede para confirmar endereço',
    patientMessage: 'Onde fica o consultório?',
    inadequateReply: 'No VivStar.',
    humanizedReply:
      'O consultório fica no Centro Clínico VivStar, aqui em Rio Verde – GO ([Endereço confirmado pela clínica]).\n\nSe precisar, posso te enviar a localização exata pelo WhatsApp para facilitar seu deslocamento. Você mora em Rio Verde ou vem de outra cidade?',
    whyItFails: 'Resposta vaga obriga o paciente a pesquisar sozinho e não verifica necessidades de deslocamento.',
  },
  {
    id: 7,
    scenario: 'Paciente diz que vai pensar ou falar com família',
    patientMessage: 'Vou conversar com meus filhos primeiro.',
    inadequateReply: 'Ok, quando decidir avisa.',
    humanizedReply:
      'Claro, Dona Helena! Fique totalmente à vontade para conversar com seus filhos.\n\nSe ajudar na conversa com eles, posso te deixar os detalhes de endereço e formas de pagamento por escrito aqui.\n\nTudo bem se eu retornar o contato em alguns dias para saber se surgiu alguma dúvida?',
    whyItFails: 'Deixa o contato sem próximo passo nem permissão de acompanhamento.',
  },
  {
    id: 8,
    scenario: 'Confirmação de agendamento',
    patientMessage: 'Pode marcar quinta às 15h então.',
    inadequateReply: 'Agendado.',
    humanizedReply:
      'Perfeito, Roberto!\n\nSua consulta com o Dr. Artelho está agendada:\nData: quinta-feira, [data]\nHorário: 15h\nLocal: Centro Clínico VivStar – Rio Verde/GO ([Endereço confirmado pela clínica])\n\nAgradecemos pela confiança e será um prazer receber você!',
    whyItFails: 'Uma única palavra não confirma data, hora ou local e aumenta o risco de falta ou atraso.',
  },
  {
    id: 9,
    scenario: 'Paciente pergunta sobre aplicação de toxina botulínica',
    patientMessage: 'Quanto custa a aplicação de botox para distonia?',
    inadequateReply: 'Não passamos valor de procedimento por aqui.',
    humanizedReply:
      'Olá, Fernanda! Tudo bem?\n\nO Dr. Artelho realiza aplicação terapêutica de toxina botulínica na neurologia quando há indicação clínica.\n\nComo o protocolo e o orçamento dependem da avaliação individualizada do caso, o primeiro passo é a consulta neurológica. Gostaria de saber como funciona o agendamento?',
    whyItFails: 'Recusar informação de forma ríspida gera frustração; explicar o porquê com clareza gera credibilidade.',
  },
  {
    id: 10,
    scenario: 'Paciente pede resultado ou interpretação de exame pelo WhatsApp',
    patientMessage: 'Fiz uma ressonância, posso mandar foto para o doutor ver se deu algo grave?',
    inadequateReply: 'Manda aí que eu olho ou passo pro médico.',
    humanizedReply:
      'Olá, Marcelo! Entendo sua ansiedade para saber sobre o exame.\n\nPor segurança e ética médica, a análise de exames precisa ser feita diretamente pelo Dr. Artelho considerando todo o seu histórico clínico. Se você já é paciente em acompanhamento, vou registrar sua solicitação conforme nosso protocolo; se busca avaliação inicial, posso verificar um horário próximo para você.',
    whyItFails: 'Prometer análise informal cria risco clínico, ético e frustração de expectativa.',
  },
  {
    id: 11,
    scenario: 'Paciente cancela a consulta na véspera',
    patientMessage: 'Não vou conseguir ir amanhã, surgiu um imprevisto.',
    inadequateReply: 'Ok, cancelado.',
    humanizedReply:
      'Entendi, Patrícia. Obrigada por nos avisar com antecedência!\n\nEspero que esteja tudo bem por aí. Gostaria que eu já verificasse uma nova data que fique mais confortável para sua rotina?',
    whyItFails: 'Trata o cancelamento como perda definitiva em vez de oportunidade natural de reagendamento.',
  },
  {
    id: 12,
    scenario: 'Paciente pergunta sobre pagamento no cartão',
    patientMessage: 'Aceita cartão de crédito?',
    inadequateReply: 'Sim.',
    humanizedReply:
      'Sim, Eduardo! Disponibilizamos pagamento por cartão para facilitar sua organização.\n\n[Condições de parcelamento: confirmar com a clínica]. Posso verificar os horários disponíveis desta semana para você?',
    whyItFails: 'Desperdiça o sinal claro de intenção de compra sem conduzir para a agenda.',
  },
  {
    id: 13,
    scenario: 'Paciente agradece após receber informações',
    patientMessage: 'Muito obrigada pela atenção!',
    inadequateReply: 'Disponha.',
    humanizedReply:
      'Nós que agradecemos pelo seu contato e confiança, Beatriz! Qualquer dúvida que surgir, estou por aqui para te ajudar.',
    whyItFails: '"Disponha" é impessoal e distante; um encerramento cordial fixa uma impressão memorável.',
  },
  {
    id: 14,
    scenario: 'Paciente reclama que está caro',
    patientMessage: 'Achei o valor puxado para mim agora.',
    inadequateReply: 'Infelizmente é esse o preço do médico.',
    humanizedReply:
      'Compreendo perfeitamente, Cláudio. Planejar um atendimento particular exige organização.\n\nO atendimento do Dr. Artelho é individualizado, focado na investigação completa dos sintomas e do histórico de cada paciente. Caso ajude no seu planejamento, trabalhamos com pagamento por cartão. Gostaria de verificar as condições disponíveis?',
    whyItFails: 'Soa defensivo. Acolher a percepção e reforçar o cuidado individualizado preserva o respeito.',
  },
  {
    id: 15,
    scenario: 'Paciente relata sintoma de alerta agudo (Urgência)',
    patientMessage: 'Meu pai perdeu a força do braço esquerdo agora de repente e a fala enrolou.',
    inadequateReply: 'Temos consulta particular amanhã às 9h, quer agendar?',
    humanizedReply:
      'Atenção, Marcos: perda súbita de força e alteração repentina na fala são sinais de urgência médica.\n\nNeste momento, não aguarde consulta de consultório: procure imediatamente o pronto-socorro mais próximo ou acione o SAMU pelo telefone 192.',
    whyItFails: 'Nunca se agenda consulta eletiva diante de suspeita de AVC agudo; a vida do paciente vem sempre antes.',
  },
];

export const CH3_LEAD_PROFILES = [
  {
    tier: 'Lead Frio',
    definition: 'Demonstrou curiosidade inicial (clicou no anúncio, perguntou "quanto custa" ou "atende Unimed"), mas ainda não amadureceu a decisão.',
    signals: 'Mensagens curtas, perguntas genéricas, silêncio após primeira resposta.',
    approach: 'Acolher com áudio curto, fazer 1 pergunta consultiva leve e convidar para conhecer o trabalho educativo do Dr. Artelho.',
  },
  {
    tier: 'Lead Morno',
    definition: 'Possui uma queixa ou necessidade clara e está comparando alternativas, conversando com familiares ou organizando finanças.',
    signals: 'Descreve sintomas ou menciona familiar, pergunta sobre reembolso, endereço ou funcionamento da consulta.',
    approach: 'Gerar valor personalizado, esclarecer dúvidas objetivas (cartão/reembolso) e conduzir cadência educativa de 7 dias.',
  },
  {
    tier: 'Lead Quente',
    definition: 'Demonstra intenção explícita de agendamento e busca disponibilidade próxima.',
    signals: 'Pergunta "quais horários vocês têm?", "atende amanhã?", "aceita cartão para passar essa semana?".',
    approach: 'Responder rapidamente, aplicar técnica de duas opções de horário real e concluir confirmação completa.',
  },
  {
    tier: 'Paciente Ativo',
    definition: 'Já realizou consulta ou procedimento recente e mantém acompanhamento contínuo com o Dr. Artelho.',
    signals: 'Solicita retorno, envio de exames, renovação de receita ou nova aplicação de toxina botulínica.',
    approach: 'Agilidade prioritária, cordialidade de quem já conhece a casa e encaminhamento rigoroso entre administrativo e clínico.',
  },
  {
    tier: 'Paciente Inativo',
    definition: 'Já passou em consulta no passado, mas não realizou retornos ou acompanhamentos recentes.',
    signals: 'Contato antigo sem movimentação no CRM ou retorno espontâneo após meses.',
    approach: 'Receber com reconhecimento ("Que bom falar com você novamente!"), atualizar dados e verificar necessidade atual de reavaliação.',
  },
];

export const CH4_RESPONSE_PROTOCOLS = [
  {
    scenario: 'Durante o expediente',
    sla: 'Meta: até 5 minutos',
    procedure: 'Priorizar novos leads sem deixar pacientes ativos esperando. Enviar texto inicial + áudio humanizado curto na sequência.',
  },
  {
    scenario: 'Horário de almoço',
    sla: 'Retorno imediato ao retomar',
    procedure: 'Ativar mensagem acolhedora de intervalo informando o horário exato de retorno. Responder por ordem de chegada ao voltar.',
  },
  {
    scenario: 'Fora do expediente (noite)',
    sla: 'Primeira hora da manhã seguinte',
    procedure: 'Mensagem automática acolhedora informando horário de atendimento. Ao abrir a clínica, responder antes de tarefas burocráticas.',
  },
  {
    scenario: 'Finais de semana e feriados',
    sla: 'Primeira hora do próximo dia útil',
    procedure: 'Mensagem automática cordial com orientação de emergência (SAMU 192) caso haja sintomas agudos graves. Retomar com nome do paciente.',
  },
  {
    scenario: 'Mensagens acumuladas',
    sla: 'Triagem por urgência e recência',
    procedure: '1º Urgências/confirmações do dia; 2º Novos leads de tráfego pago (mais recentes primeiro); 3º Dúvidas gerais e cadências.',
  },
  {
    scenario: 'Ligações não atendidas',
    sla: 'Retorno em até 15 minutos',
    procedure: 'Retornar ligação ou enviar mensagem pelo WhatsApp identificando a equipe do Dr. Artelho e perguntando como ajudar.',
  },
  {
    scenario: 'Formulários de anúncios',
    sla: 'Meta: até 5 minutos',
    procedure: 'Chamar pelo nome preenchido no formulário, mencionando que recebeu a solicitação de contato sobre atendimento neurológico.',
  },
  {
    scenario: 'Encaminhados pelo Instagram (Direct)',
    sla: 'Direcionar ou acolher no mesmo dia',
    procedure: 'Responder o Direct agradecendo e convidando para o WhatsApp oficial para agilizar informações de agenda e avaliação.',
  },
  {
    scenario: 'Encaminhados pelo Google (Perfil/Busca)',
    sla: 'Meta: até 5 minutos',
    procedure: 'Pacientes do Google costumam estar em busca ativa de solução imediata; priorizar acolhimento, localização VivStar e oferta de horários.',
  },
];

export const CH4_ABSENCE_MESSAGES = [
  {
    title: 'Fora do expediente comercial',
    text: 'Olá! Que bom receber seu contato.\n\nNo momento estamos fora do nosso horário de atendimento no consultório do Dr. Artelho Guimarães (Neurologista).\n\nNossa equipe retorna o atendimento [horários de atendimento]. Assim que iniciarmos o expediente, responderemos sua mensagem com atenção.\n\n*Em caso de urgência médica imediata, procure o pronto-socorro mais próximo ou acione o SAMU 192.*',
  },
  {
    title: 'Horário de almoço',
    text: 'Olá! Obrigada pelo contato com a equipe do Dr. Artelho Guimarães.\n\nEstamos em intervalo de almoço e retomaremos os atendimentos às [horário de retorno].\n\nPode deixar sua mensagem por aqui informando para quem seria a avaliação que logo te responderemos!',
  },
  {
    title: 'Finais de semana e feriados',
    text: 'Olá! Agradecemos sua mensagem para o consultório do Dr. Artelho Guimarães.\n\nNosso atendimento administrativo funciona em dias úteis ([horários de atendimento]). Responderemos você logo no início do próximo dia útil.\n\n*Para situações de urgência neurológica aguda, procure imediatamente atendimento hospitalar ou ligue 192 (SAMU).*',
  },
];

export const CH5_FIRST_CONTACT_VARIATIONS = [
  {
    channel: 'Anúncio Pago (Meta Ads / Formulário)',
    text: 'Olá, [nome]! Tudo bem?\n\nVi que você solicitou informações pelo nosso anúncio sobre o atendimento do Dr. Artelho Guimarães, neurologista.\n\nMeu nome é [nome da secretária] e vou te auxiliar por aqui!',
    audio: 'Oi, [nome], tudo bem? Seja muito bem-vindo ao atendimento do Dr. Artelho! Recebemos seu contato pelo anúncio e antes de te passar os detalhes sobre a consulta, quero entender direitinho o que você está buscando: o atendimento seria para você ou para algum familiar? Pode me contar com calma.',
  },
  {
    channel: 'Google (Perfil da Empresa / Pesquisa)',
    text: 'Olá, [nome]! Tudo bem? Que bom receber seu contato!\n\nMeu nome é [nome da secretária], da equipe do Dr. Artelho Guimarães (Neurologista, no Centro Clínico VivStar em Rio Verde).\n\nComo posso te ajudar hoje?',
    audio: 'Oi, [nome], tudo bem? Aqui é a [nome da secretária], da equipe do Dr. Artelho Guimarães. Que bom falar com você! Me conta rapidinho o que motivou sua busca por um neurologista hoje e se a consulta seria para você ou para outra pessoa, assim já te oriento certinho.',
  },
  {
    channel: 'Instagram (Link da Bio ou Direct)',
    text: 'Olá, [nome]! Tudo bem?\n\nQue alegria receber seu contato vindo lá do Instagram do Dr. Artelho!\n\nSou a [nome da secretária], da equipe de atendimento, e estou aqui para te orientar.',
    audio: 'Oi, [nome], tudo bem? Que bom te receber por aqui depois do contato pelo Instagram! Quero entender um pouquinho melhor o que chamou sua atenção ou qual sintoma você gostaria de avaliar com o Dr. Artelho. É para você ou para algum familiar?',
  },
  {
    channel: 'Indicação de Paciente ou Colega Médico',
    text: 'Olá, [nome]! Tudo bem?\n\nFicamos muito felizes em saber que você chegou até nós por indicação!\n\nSou a [nome da secretária], da equipe do Dr. Artelho Guimarães, neurologista, e vou cuidar do seu atendimento por aqui.',
    audio: 'Oi, [nome], tudo bem? Seja muito bem-vindo! É sempre uma honra receber pacientes que chegam por indicação. Me conta com tranquilidade o que você está buscando neste momento para que eu possa te explicar como funciona a avaliação com o Dr. Artelho.',
  },
  {
    channel: 'Contato Genérico ("Oi" / "Bom dia" sem contexto)',
    text: 'Olá! Tudo bem? Seja bem-vindo ao atendimento do Dr. Artelho Guimarães, neurologista.\n\nMeu nome é [nome da secretária] e vou te auxiliar por aqui.\n\nComo você se chama?',
    audio: 'Oi! Tudo bem? Aqui é a [nome da secretária], da equipe do Dr. Artelho Guimarães. Seja muito bem-vindo! Como posso te chamar e o que você está precisando hoje? Pode me contar com calma.',
  },
];

export const CH6_CLINICAL_SCRIPTS: ClinicalScript[] = [
  {
    id: 'parkinson',
    condition: 'Doença de Parkinson',
    focusArea: 'Distúrbios do movimento · Acompanhamento longitudinal',
    script:
      'Entendi, [nome]. O Dr. Artelho realiza atendimento voltado a pacientes com Doença de Parkinson, avaliando de maneira individualizada os sintomas motores, as medicações em uso e as necessidades de cada etapa.\n\nA consulta seria para uma primeira avaliação ou para dar continuidade a um acompanhamento já existente?',
    strategicNote: 'Acolha a rotina do paciente/familiar sem prometer cura ou ajuste terapêutico antes da consulta.',
  },
  {
    id: 'tremores',
    condition: 'Tremores e Tremor Essencial',
    focusArea: 'Distúrbios do movimento · Diagnóstico diferencial',
    script:
      'Entendi, [nome]. Imagino o quanto os tremores podem interferir em atividades simples do dia a dia.\n\nO Dr. Artelho atua especificamente com distúrbios do movimento, incluindo a investigação e diferenciação dos diversos tipos de tremores, como o tremor essencial.\n\nPosso te explicar como funciona a avaliação e verificar os horários disponíveis?',
    strategicNote: 'Mostre empatia com o impacto funcional nas tarefas diárias (escrever, segurar copo).',
  },
  {
    id: 'distonias',
    condition: 'Distonias (Cervical, Focal, Blefaroespasmo, Espasmo Hemifacial)',
    focusArea: 'Distúrbios do movimento · Avaliação especializada',
    script:
      'Compreendo, [nome]. Contrações involuntárias ou desvios musculares realmente costumam gerar bastante desconforto.\n\nO Dr. Artelho atende casos de distonias, blefaroespasmo e espasmo hemifacial, realizando uma avaliação neurológica detalhada para definir a melhor conduta para cada caso.\n\nVocê já passou por alguma avaliação anterior ou seria o primeiro atendimento para esse sintoma?',
    strategicNote: 'Muitos pacientes com distonia passaram anos sem diagnóstico claro; valide essa jornada.',
  },
  {
    id: 'espasticidade',
    condition: 'Espasticidade e Espasticidade pós-AVC',
    focusArea: 'Reabilitação neurológica · Rigidez muscular',
    script:
      'Entendi, [nome]. A rigidez muscular após um AVC exige um olhar atento para buscar mais conforto e funcionalidade.\n\nO Dr. Artelho realiza avaliação neurológica para casos de espasticidade, analisando o histórico clínico e as possibilidades terapêuticas indicadas para o paciente.\n\nO paciente já realiza fisioterapia ou acompanhamento médico atualmente?',
    strategicNote: 'Verifique também questões de acessibilidade/mobilidade para a ida ao Centro Clínico VivStar.',
  },
  {
    id: 'movimentos',
    condition: 'Movimentos Involuntários (Coreia / Doença de Huntington)',
    focusArea: 'Distúrbios do movimento · Investigação sensível',
    script:
      'Agradeço por compartilhar isso comigo, [nome]. Movimentos involuntários merecem uma investigação cuidadosa e respeitosa.\n\nO Dr. Artelho tem atuação direcionada aos distúrbios do movimento, conduzindo cada avaliação com atenção ao histórico pessoal e familiar.\n\nVocês possuem exames ou relatórios anteriores que possam trazer no dia da consulta?',
    strategicNote: 'Comunique com extrema serenidade e discrição; famílias com histórico hereditário carregam forte carga emocional.',
  },
  {
    id: 'enxaqueca',
    condition: 'Enxaqueca',
    focusArea: 'Cefaleias · Controle de crises',
    script:
      'Imagino o quanto crises frequentes de dor de cabeça atrapalham seu trabalho e seu descanso, [nome].\n\nO Dr. Artelho realiza avaliação neurológica para investigação de enxaqueca, considerando a frequência das crises e o impacto na sua rotina para orientar o tratamento adequado.\n\nVocê prefere atendimento pela manhã ou à tarde para organizarmos sua consulta?',
    strategicNote: 'Atenção: se o paciente relatar dor de cabeça súbita e explosiva ("pior dor da vida" neste instante), oriente pronto-socorro imediato.',
  },
  {
    id: 'toxina',
    condition: 'Interesse em Aplicação de Toxina Botulínica Terapêutica',
    focusArea: 'Procedimento neurológico sob indicação médica',
    script:
      'Olá, [nome]! O Dr. Artelho realiza aplicação terapêutica de toxina botulínica na neurologia — utilizada conforme avaliação médica em quadros como distonias, blefaroespasmo, espasmo hemifacial, espasticidade ou enxaqueca crônica.\n\nPara confirmar a indicação, definir a dose e passar o orçamento exato do procedimento, é necessária primeiro a consulta de avaliação.\n\nPosso verificar os próximos horários de consulta para você?',
    strategicNote: 'Jamais garanta que o procedimento será feito no mesmo dia ou informe preço fechado antes da avaliação.',
  },
  {
    id: 'sem-diagnostico',
    condition: 'Paciente sem Diagnóstico Definido',
    focusArea: 'Avaliação neurológica geral e investigação',
    script:
      'Entendo perfeitamente sua preocupação, [nome]. Conviver com sintomas sem ter clareza do diagnóstico gera muita insegurança.\n\nNa consulta particular, o Dr. Artelho analisa todo o histórico, examina o paciente com calma e avalia exames anteriores para construir uma hipótese diagnóstica segura.\n\nQual período do dia costuma ser melhor para você vir ao consultório?',
    strategicNote: 'Reforce que trazer exames e lista de medicamentos antigos ajuda muito na primeira consulta.',
  },
  {
    id: 'familiares',
    condition: 'Familiares e Cuidadores Agendando para Terceiros',
    focusArea: 'Acolhimento ao cuidador · Logística e conforto',
    script:
      'Que cuidado bonito da sua parte buscar esse atendimento, [nome]. Sabemos que organizar a saúde de quem amamos exige atenção aos detalhes.\n\nVocê virá acompanhando o paciente no dia da consulta? Pergunto porque isso nos ajuda a orientar sobre acesso ao Centro Clínico VivStar e documentos úteis para trazer no dia.',
    strategicNote: 'Sempre valide o papel do familiar e confirme o nome completo do paciente no agendamento.',
  },
  {
    id: 'segunda-opiniao',
    condition: 'Paciente Buscando Segunda Opinião Médica',
    focusArea: 'Revisão clínica ética e individualizada',
    script:
      'Compreendo perfeitamente, [nome]. Buscar uma segunda opinião é um direito seu e traz mais segurança para decisões importantes de saúde.\n\nO Dr. Artelho analisará o caso com atenção, respeitando todo o histórico já construído e esclarecendo suas dúvidas com clareza.\n\nVocê já possui relatórios ou receitas atuais para trazer no dia?',
    strategicNote: 'Nunca critique o médico anterior; posicione a consulta como revisão complementar serena.',
  },
];

export const CH8_INSURANCE_SCENARIOS: ObjectionScript[] = [
  {
    id: 'conv-1',
    title: '1. Pergunta direta sobre Unimed',
    patientSays: 'Vocês atendem pela Unimed?',
    recommendedReply:
      'Olá, [nome]! Tudo bem?\n\nO atendimento do Dr. Artelho é exclusivamente particular.\n\nDependendo das regras do seu plano, também existe a possibilidade de solicitar reembolso, e fornecemos a documentação necessária para isso.\n\nMe conta uma coisa: você está buscando atendimento para você ou para algum familiar? Quero entender melhor sua necessidade para conseguir te orientar.',
    commercialGoal: 'Informar a modalidade sem encerrar o diálogo e abrir a etapa consultiva.',
    continueOpportunity: true,
  },
  {
    id: 'conv-2',
    title: '2. Pergunta sobre outros convênios (Bradesco, SulAmérica, Amil, Ipasgo)',
    patientSays: 'Atende plano de saúde X ou só particular?',
    recommendedReply:
      'Olá, [nome]! Tudo bem?\n\nAtualmente o Dr. Artelho realiza atendimentos exclusivamente na modalidade particular aqui no Centro Clínico VivStar.\n\nEm muitos planos, especialmente categorias com livre escolha, o paciente consegue solicitar reembolso com a nota fiscal e o relatório que emitimos.\n\nQual seria o motivo da sua busca por um neurologista neste momento?',
    commercialGoal: 'Esclarecer o modelo particular e investigar a necessidade clínica antes de discutir valores.',
    continueOpportunity: true,
  },
  {
    id: 'conv-3',
    title: '3. Paciente diz que o plano NÃO possui reembolso',
    patientSays: 'Meu plano da Unimed não tem reembolso.',
    recommendedReply:
      'Entendi, [nome]. Sem problemas!\n\nCaso você considere a possibilidade de realizar uma consulta particular, também trabalhamos com pagamento por cartão.\n\nPosso te explicar como funciona o atendimento e verificar as condições disponíveis para você?',
    commercialGoal: 'Apresentar alternativa viável de pagamento sem insistir no reembolso.',
    continueOpportunity: true,
  },
  {
    id: 'conv-4',
    title: '4. Paciente pergunta se tem desconto para quem possui Unimed',
    patientSays: 'Quem tem Unimed tem algum desconto na consulta particular?',
    recommendedReply:
      'Olá, [nome]! Não trabalhamos com tabela diferenciada por convênio, pois o atendimento é integralmente particular.\n\nO que fazemos para facilitar é disponibilizar o pagamento por cartão e emitir toda a documentação caso seu contrato permita reembolso.\n\nVocê está buscando avaliação para qual queixa ou situação?',
    commercialGoal: 'Manter coerência comercial ética e redirecionar para o motivo do contato.',
    continueOpportunity: true,
  },
  {
    id: 'conv-5',
    title: '5. Paciente pergunta se o médico aceita guia de exame pelo convênio',
    patientSays: 'Se eu passar particular, os exames que ele pedir eu consigo fazer pelo meu plano?',
    recommendedReply:
      'Essa é uma dúvida muito comum, [nome]! Muitos pacientes realizam a consulta particular com o Dr. Artelho e verificam junto ao seu convênio a cobertura ou liberação dos exames solicitados, conforme as regras de cada operadora.\n\nPosso te passar os detalhes da consulta e verificar a agenda?',
    commercialGoal: 'Orientar com cautela (depende da regra de cada operadora) sem prometer cobertura de terceiros.',
    continueOpportunity: true,
  },
  {
    id: 'conv-6',
    title: '6. Paciente reclama que já paga plano caro e não quer pagar consulta',
    patientSays: 'Já pago o convênio todo mês, fica difícil pagar particular por fora.',
    recommendedReply:
      'Compreendo totalmente sua colocação, [nome]. Realmente pesa no orçamento pagar o plano e ainda avaliar uma consulta particular.\n\nMuitos pacientes nos procuram quando precisam de uma avaliação neurológica específica, especialmente em distúrbios do movimento, ou quando desejam mais agilidade para iniciar o acompanhamento.\n\nSe em algum momento fizer sentido para você ou sua família, estamos à disposição.',
    commercialGoal: 'Validar o sentimento financeiro sem atacar o plano de saúde e sem pressionar.',
    continueOpportunity: true,
  },
  {
    id: 'conv-7',
    title: '7. Paciente já tentou pelo convênio e não conseguiu vaga ou ficou inseguro',
    patientSays: 'Pelo plano só consegui vaga para daqui a 3 meses e estou com muitos tremores.',
    recommendedReply:
      'Imagino sua preocupação em esperar tanto tempo sentindo esse sintoma, [nome].\n\nAqui no consultório conseguimos organizar sua avaliação particular com o Dr. Artelho de forma individualizada e muito mais próxima.\n\nPosso verificar os horários disponíveis desta semana e te explicar as opções de pagamento por cartão?',
    commercialGoal: 'Aproveitar a janela de urgência emocional legítima para apresentar solução imediata.',
    continueOpportunity: true,
  },
  {
    id: 'conv-8',
    title: '8. Paciente pergunta quanto o convênio reembolsa',
    patientSays: 'Quanto a Unimed devolve no reembolso?',
    recommendedReply:
      'O valor exato do reembolso varia bastante conforme o contrato e a categoria de cada plano, [nome].\n\nPor isso, recomendamos sempre confirmar diretamente com a operadora antes da consulta. Da nossa parte, emitimos a nota fiscal e a documentação necessária conforme previsto.\n\nPosso verificar as datas disponíveis caso você queira consultar seu plano antes?',
    commercialGoal: 'Ser transparente e não prometer percentuais de reembolso que não controla.',
    continueOpportunity: true,
  },
  {
    id: 'conv-9',
    title: '9. Familiar quer saber se o convênio cobre toxina botulínica aplicada em clínica',
    patientSays: 'O plano paga a aplicação de botox neurológico?',
    recommendedReply:
      'Olá, [nome]! No consultório do Dr. Artelho o atendimento é particular.\n\nPara casos em que o médico avalia indicação de toxina botulínica, ele explica durante a consulta todas as possibilidades clínicas e orientações pertinentes.\n\nGostaria de agendar a consulta inicial de avaliação para que o Dr. Artelho analise o caso?',
    commercialGoal: 'Separar a etapa da consulta de avaliação de expectativas sobre cobertura do plano.',
    continueOpportunity: true,
  },
  {
    id: 'conv-10',
    title: '10. Paciente afirma definitivamente que só pode atender pelo convênio',
    patientSays: 'Entendi, mas no momento só consigo passar se for pelo convênio mesmo.',
    recommendedReply:
      'Compreendo perfeitamente, [nome].\n\nAgradeço muito pelo seu contato e, caso futuramente precise de uma avaliação particular, estaremos à disposição para te receber.\n\nSe desejar, também pode acompanhar o Instagram do Dr. Artelho, onde ele compartilha conteúdos educativos sobre saúde neurológica: [Link do Instagram].',
    commercialGoal: 'Encerrar com elegância, respeitar a autonomia do paciente e mantê-lo conectado à autoridade do médico.',
    continueOpportunity: false,
  },
];

export const CH9_FINANCIAL_SCRIPTS: ObjectionScript[] = [
  {
    id: 'fin-1',
    title: '1. Paciente pergunta o valor diretamente',
    patientSays: 'Quanto custa a consulta?',
    recommendedReply:
      'Claro, [nome]!\n\nO valor da consulta particular com o Dr. Artelho é de R$ [valor].\n\nTambém disponibilizamos pagamento por cartão.\n\nPosso verificar os próximos horários disponíveis para você?',
    commercialGoal: 'Transparência direta com condução imediata para agenda.',
    continueOpportunity: true,
  },
  {
    id: 'fin-2',
    title: '2. Paciente considera o valor elevado',
    patientSays: 'Nossa, achei um pouco caro.',
    recommendedReply:
      'Entendo perfeitamente, [nome].\n\nO atendimento do Dr. Artelho é individualizado, considerando as necessidades e o histórico de cada paciente para uma avaliação neurológica completa.\n\nCaso ajude no seu planejamento, disponibilizamos pagamento por cartão ([condições de parcelamento]). Gostaria que eu verificasse os detalhes para você?',
    commercialGoal: 'Reposicionar preço como cuidado individualizado e oferecer facilidade de pagamento.',
    continueOpportunity: true,
  },
  {
    id: 'fin-3',
    title: '3. Paciente precisa esperar o pagamento / quinto dia útil',
    patientSays: 'Só vou conseguir marcar depois que eu receber no dia 5.',
    recommendedReply:
      'Compreendo perfeitamente, [nome]! É super importante respeitar seu planejamento.\n\nSe preferir, já podemos deixar um horário pré-organizado para após o dia 5, ou você prefere que eu retome o contato com você nessa data para escolhermos o melhor dia?',
    commercialGoal: 'Não perder o lead no vácuo; agendar retorno programado com autorização.',
    continueOpportunity: true,
  },
  {
    id: 'fin-4',
    title: '4. Paciente precisa conversar com o marido ou esposa',
    patientSays: 'Vou conversar com meu marido e depois te dou retorno.',
    recommendedReply:
      'Claro, [nome]! Conversem com calma.\n\nPara facilitar para vocês dois, resumo aqui: atendimento particular no Centro Clínico VivStar, valor de R$ [valor], com opção de cartão ([condições de parcelamento]).\n\nPosso te enviar uma mensagem amanhã ou depois de amanhã para saber o que decidiram?',
    commercialGoal: 'Dar argumentos objetivos para a decisão em casa e pedir autorização para retorno.',
    continueOpportunity: true,
  },
  {
    id: 'fin-5',
    title: '5. Paciente idoso ou cuidador precisa alinhar com os filhos',
    patientSays: 'Preciso ver com meus filhos quem vai pagar e me levar.',
    recommendedReply:
      'Perfeito, [nome]! Faz muito bem alinhar tudo com seus filhos.\n\nSe quiser, pode até encaminhar esta mensagem para o grupo da família — aqui constam o local (Centro Clínico VivStar), o valor (R$ [valor]) e o pagamento por cartão.\n\nQuando preferir que eu retorne para você me contar o melhor horário?',
    commercialGoal: 'Facilitar o compartilhamento das informações corretas com os decisores familiares.',
    continueOpportunity: true,
  },
  {
    id: 'fin-6',
    title: '6. Paciente está comparando valores entre clínicas',
    patientSays: 'Estou cotando valores em alguns consultórios primeiro.',
    recommendedReply:
      'Você faz muito bem em pesquisar com calma, [nome].\n\nNa hora de comparar, vale considerar o foco de atuação do profissional: o Dr. Artelho é neurologista com foco em distúrbios do movimento e realiza uma avaliação individualizada do histórico clínico.\n\nCaso queira tirar alguma dúvida sobre como funciona o atendimento para ajudar na sua escolha, estou à disposição!',
    commercialGoal: 'Diferenciar pela especialidade e personalização, sem falar mal de concorrentes.',
    continueOpportunity: true,
  },
  {
    id: 'fin-7',
    title: '7. Paciente diz que encontrou outro médico mais barato',
    patientSays: 'Vi outro neurologista cobrando mais barato aqui na cidade.',
    recommendedReply:
      'Entendo, [nome]. Cada consultório define seus valores conforme sua estrutura e modelo de atendimento.\n\nNo consultório do Dr. Artelho, priorizamos uma investigação individualizada, atenção dedicada ao histórico do paciente e acompanhamento próximo quando indicado.\n\nSe você sentir que esse formato faz sentido para o seu caso, será um prazer te receber!',
    commercialGoal: 'Sustentar posicionamento premium sem entrar em leilão de preço.',
    continueOpportunity: true,
  },
  {
    id: 'fin-8',
    title: '8. Paciente pede desconto',
    patientSays: 'Não tem como fazer um descontinho à vista no Pix?',
    recommendedReply:
      'Agradeço pela pergunta, [nome]! O valor da consulta já é padronizado em R$ [valor] para todos os pacientes particulares, portanto não tenho autonomia para conceder descontos.\n\nO que conseguimos oferecer para facilitar são as opções de pagamento no cartão ([condições de parcelamento]).\n\nGostaria de verificar os horários disponíveis?',
    commercialGoal: 'Recusar com firmeza educada e manter respeito à política comercial da clínica.',
    continueOpportunity: true,
  },
  {
    id: 'fin-9',
    title: '9. Paciente pergunta sobre parcelamento',
    patientSays: 'Parcela em quantas vezes no cartão?',
    recommendedReply:
      'Claro, [nome]! Vou verificar as condições de pagamento disponíveis para te passar as informações certinhas: [condições de parcelamento].\n\nQual período do dia fica mais prático para você agendar?',
    commercialGoal: 'Confirmar apenas regras reais da clínica e avançar para escolha de turno.',
    continueOpportunity: true,
  },
  {
    id: 'fin-10',
    title: '10. Paciente pergunta se tem retorno incluso',
    patientSays: 'Esse valor já dá direito a retorno para mostrar exames?',
    recommendedReply:
      'Boa pergunta, [nome]! Nossa política de retorno funciona assim: [política de retorno].\n\nTodas as orientações sobre retorno e entrega de exames são explicadas com total transparência já na consulta. Posso verificar os próximos horários para você?',
    commercialGoal: 'Informar apenas a política oficialmente confirmada pela clínica, evitando ruídos pós-consulta.',
    continueOpportunity: true,
  },
  {
    id: 'fin-11',
    title: '11. Paciente pergunta o valor da aplicação de toxina botulínica',
    patientSays: 'Qual o valor total da aplicação de toxina botulínica?',
    recommendedReply:
      'Olá, [nome]! O valor da aplicação terapêutica de toxina botulínica depende diretamente da avaliação médica, pois a dosagem, os músculos envolvidos e a indicação clínica variam de paciente para paciente.\n\nPor isso, o primeiro passo é a consulta neurológica (R$ [valor]), onde o Dr. Artelho avalia seu caso e define o planejamento terapêutico adequado.\n\nGostaria de ver as datas disponíveis para a avaliação?',
    commercialGoal: 'Explicar tecnicamente por que não existe preço tabelado sem avaliação médica.',
    continueOpportunity: true,
  },
];

export const CH10_CLOSING_EXAMPLES = [
  {
    technique: '1. Duas opções concretas',
    script: 'Tenho disponibilidade na terça-feira às 10h ou na quinta-feira às 15h. Qual desses horários fica melhor para você?',
  },
  {
    technique: '2. Preferência de período',
    script: 'Para facilitar seu agendamento, você prefere atendimento pela manhã ou à tarde?',
  },
  {
    technique: '3. Continuidade natural',
    script: 'Perfeito, [nome]! Vou verificar os horários mais próximos para conseguirmos organizar sua avaliação.',
  },
  {
    technique: '4. Disponibilidade real verificada',
    script: 'Oi, [nome]! Consegui verificar a agenda do Dr. Artelho e temos um horário disponível na [data], às [horário]. Esse horário seria bom para você?',
  },
  {
    technique: '5. Escassez verdadeira (somente quando real)',
    script: 'Oi, [nome]! Passando para te avisar que temos poucos horários disponíveis para esta semana. Ainda temos uma disponibilidade na [data], às [horário]. Gostaria que eu verificasse a possibilidade de reservar para você?',
  },
  {
    technique: '6. Alternância de dias úteis',
    script: 'Para você que vem de outra cidade, prefere encaixar no início da semana (segunda/terça) ou mais para quinta/sexta-feira?',
  },
  {
    technique: '7. Fechamento focado no acompanhante',
    script: 'Pensando no horário de trabalho do seu filho que vai te acompanhar, o final da tarde ou o primeiro horário da manhã funcionaria melhor?',
  },
  {
    technique: '8. Fechamento após tirar dúvida de pagamento',
    script: 'Confirmado então o pagamento no cartão ([condições de parcelamento]). Entre quarta às 14h e sexta às 09h30, qual fica mais confortável para você?',
  },
  {
    technique: '9. Retomada de confirmação rápida',
    script: 'Consigo segurar esse horário das [horário] na [data] enquanto confirmo seus dados básicos aqui. Qual é o seu nome completo, por favor?',
  },
  {
    technique: '10. Transição suave pós-geração de valor',
    script: 'Agora que você já conhece como o Dr. Artelho conduz a avaliação, vamos olhar a agenda desta semana juntos? Manhã ou tarde funciona melhor?',
  },
];
