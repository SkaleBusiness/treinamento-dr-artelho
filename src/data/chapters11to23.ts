import { AlternativeCadence, AudioScriptItem, CadenceDay, ObjectionScript } from '../types/manual';

export const CH11_CADENCE_DAYS: CadenceDay[] = [
  {
    day: 'Dia 1',
    title: 'Primeiro atendimento e retomada',
    objective: 'Estabelecer conexão humana e compreender a necessidade',
    channel: 'WhatsApp (Texto + Áudio 15–25s)',
    message:
      'Apresentação inicial + áudio acolhedor. Se sem resposta após algumas horas: "Oi, [nome]! Passando para saber se conseguiu visualizar minha mensagem. Estou por aqui para te auxiliar com as informações sobre o atendimento do Dr. Artelho."',
    secretaryAction: 'Enviar texto + áudio em sequência; após 3–5h sem leitura/resposta, enviar breve toque de retomada.',
    stopCondition: 'Paciente responde, agenda, recusa ou pede para parar.',
    contactStatus: 'Novo contato → Em atendimento',
  },
  {
    day: 'Dia 2',
    title: 'Demonstrar interesse genuíno',
    objective: 'Mostrar que a equipe lembra do paciente e está disponível',
    channel: 'WhatsApp (Texto curto)',
    message:
      'Oi, [nome]! Tudo bem?\n\nEstou retomando nosso contato para saber se você ainda está buscando atendimento neurológico.\n\nCaso tenha alguma dúvida, posso te ajudar por aqui.',
    secretaryAction: 'Verificar se já houve interação anterior e adaptar ao sintoma/origem se conhecido.',
    stopCondition: 'Qualquer resposta ou pedido de interrupção.',
    contactStatus: 'Aguardando resposta (D2)',
  },
  {
    day: 'Dia 3',
    title: 'Conteúdo educativo e autoridade',
    objective: 'Gerar confiança técnica e entregar valor sem cobrar decisão',
    channel: 'WhatsApp (Texto + Link Instagram/Vídeo)',
    message:
      'Oi, [nome]! Lembrei da nossa conversa e separei um conteúdo do Dr. Artelho que pode ser interessante para você.\n\nEle explica um pouco mais sobre [tema relacionado à necessidade do paciente].\n\nVou deixar o link aqui para você assistir com tranquilidade: [Link do conteúdo]',
    secretaryAction: 'Selecionar vídeo coerente com a queixa (Parkinson, tremores, distonia, espasticidade, enxaqueca ou toxina botulínica).',
    stopCondition: 'Paciente interage sobre o vídeo, agenda ou declina.',
    contactStatus: 'Nutrição educativa (D3)',
  },
  {
    day: 'Dia 4',
    title: 'Intervalo estratégico',
    objective: 'Evitar desgaste e sensação de cobrança invasiva',
    channel: 'Uso interno (CRM / WhatsApp Business)',
    message: 'Não enviar mensagem comercial automática neste dia.',
    secretaryAction: 'Revisar histórico completo, verificar etiquetas, confirmar se há horário real compatível para o Dia 5.',
    stopCondition: 'Caso o paciente mande mensagem espontânea, responder em até 5 minutos.',
    contactStatus: 'Em pausa estratégica (D4)',
  },
  {
    day: 'Dia 5',
    title: 'Oportunidade real de agendamento',
    objective: 'Facilitar a tomada de decisão com horário concreto',
    channel: 'WhatsApp (Texto objetivo)',
    message:
      'Oi, [nome]! Tudo bem?\n\nEstou organizando a agenda do Dr. Artelho e temos uma disponibilidade na [data], às [horário].\n\nLembrei que você estava buscando atendimento e quis verificar se esse horário seria interessante para você.',
    secretaryAction: 'Consultar a agenda real antes de enviar. Jamais inventar vaga ou urgência.',
    stopCondition: 'Aceite de horário, resposta com nova data ou recusa.',
    contactStatus: 'Oferta de agenda (D5)',
  },
  {
    day: 'Dia 6',
    title: 'Intervalo e organização de funil',
    objective: 'Auditar visualizações e pendências reais',
    channel: 'Uso interno (CRM)',
    message: 'Não enviar mensagem apenas para cumprir meta numérica.',
    secretaryAction: 'Checar se houve visualização sem resposta ou dúvida não respondida; preparar encerramento ético se permanecer em silêncio.',
    stopCondition: 'Resposta tardia do paciente.',
    contactStatus: 'Auditoria de funil (D6)',
  },
  {
    day: 'Dia 7',
    title: 'Encerramento acolhedor',
    objective: 'Deixar as portas abertas com elegância e vínculo de conteúdo',
    channel: 'WhatsApp (Texto cordial + Instagram)',
    message:
      'Oi, [nome]! Tudo bem?\n\nComo não conseguimos dar continuidade ao seu atendimento, vou deixar nosso contato à disposição para quando você precisar.\n\nTambém quero te convidar a acompanhar o Instagram do Dr. Artelho, onde ele compartilha informações importantes sobre saúde neurológica: [Link do Instagram]\n\nAgradeço pelo seu contato e será um prazer te receber futuramente!',
    secretaryAction: 'Atualizar etiqueta para "Atendimento encerrado" (ou "Acompanhamento futuro" se aplicável).',
    stopCondition: 'Fim natural da cadência.',
    contactStatus: 'Atendimento encerrado',
  },
];

export const CH11_ALTERNATIVE_FLOWS: AlternativeCadence[] = [
  {
    id: 'alt-1',
    scenario: '1. Paciente perguntou o preço e desapareceu',
    trigger: 'Recebeu o valor R$ [valor] e não respondeu mais.',
    steps: [
      {
        timing: '24h depois',
        action: 'Reforçar valor + cartão sem pressionar',
        script: 'Oi, [nome]! Tudo bem? Passando apenas para saber se ficou alguma dúvida sobre como funciona a consulta ou sobre as opções de pagamento no cartão. Estou por aqui!',
      },
      {
        timing: 'Dia 3',
        action: 'Enviar conteúdo educativo do Dr. Artelho',
        script: 'Oi, [nome]! Separei um vídeo curto do Dr. Artelho explicando sobre [tema]. Acredito que pode te ajudar a entender melhor a abordagem dele: [Link do conteúdo].',
      },
      {
        timing: 'Dia 7',
        action: 'Encerramento respeitoso',
        script: 'Oi, [nome]! Deixo nosso contato à disposição para quando for o melhor momento para você realizar sua avaliação. Acompanhe também os conteúdos no Instagram: [Link do Instagram].',
      },
    ],
    rule: 'Nunca perguntar "E aí, achou caro?" ou enviar cobranças secas.',
  },
  {
    id: 'alt-2',
    scenario: '2. Paciente perguntou sobre convênio e desapareceu',
    trigger: 'Informado que é particular/reembolso e ficou em silêncio.',
    steps: [
      {
        timing: 'Dia 2',
        action: 'Abrir canal consultivo sobre a necessidade',
        script: 'Olá, [nome]! Tudo bem? Mesmo que nosso atendimento seja particular, fico à disposição caso queira tirar dúvidas sobre como funciona a avaliação ou sobre os documentos para reembolso junto ao seu plano.',
      },
      {
        timing: 'Dia 5',
        action: 'Conteúdo + porta aberta',
        script: 'Oi, [nome]! Compartilho o perfil do Dr. Artelho no Instagram ([Link do Instagram]), onde ele publica orientações educativas sobre neurologia. Se em algum momento precisar de atendimento particular, será um prazer te receber!',
      },
    ],
    rule: 'Se o paciente já disse que só faz por convênio, não insistir na venda; ir direto ao encerramento cordial.',
  },
  {
    id: 'alt-3',
    scenario: '3. Demonstrou interesse em agendar, mas não confirmou horário',
    trigger: 'Chegou à etapa de oferta de horários e parou de responder.',
    steps: [
      {
        timing: '4 a 6h depois',
        action: 'Checagem gentil de disponibilidade',
        script: 'Oi, [nome]! Conseguiu olhar sua rotina para ver se o horário de [data] às [horário] funciona para você?',
      },
      {
        timing: 'Dia 3',
        action: 'Nova opção real de período',
        script: 'Olá, [nome]! Caso aquele horário não tenha ficado bom, ainda temos opção no período da [manhã/tarde] na [nova data]. Gostaria que eu verificasse para você?',
      },
    ],
    rule: 'Nunca "reservar sem confirmação" bloqueando a agenda do médico sem o aceite do paciente.',
  },
  {
    id: 'alt-4',
    scenario: '4. Paciente precisa conversar com familiares',
    trigger: 'Disse "vou ver com meu marido / esposa / filhos".',
    steps: [
      {
        timing: 'Dia 2 ou 3 (conforme combinado)',
        action: 'Retorno combinado com resumo prático',
        script: 'Oi, [nome]! Tudo bem? Passando como combinamos para saber se você conseguiu conversar com sua família e se surgiu alguma dúvida sobre o atendimento ou localização no VivStar.',
      },
      {
        timing: 'Dia 6',
        action: 'Facilitação de horários para acompanhante',
        script: 'Olá, [nome]! Caso algum familiar precise ir com você, temos horários em períodos variados nesta semana. Posso te passar as opções para facilitar para vocês?',
      },
    ],
    rule: 'Respeitar o tempo da decisão familiar; enviar sempre resumo limpo que possa ser encaminhado.',
  },
  {
    id: 'alt-5',
    scenario: '5. Paciente pediu para retornar em outra data',
    trigger: 'Pediu contato após receber, após viagem ou no próximo mês.',
    steps: [
      {
        timing: 'Na data autorizada',
        action: 'Retomada exata com memória do contexto',
        script: 'Olá, [nome]! Tudo bem? Conforme combinamos, estou entrando em contato hoje para vermos como ficou sua programação para a consulta com o Dr. Artelho. Qual período da semana fica melhor agora?',
      },
    ],
    rule: 'Agendar lembrete no CRM/agenda da secretária; nunca ignorar o pedido nem chamar antes da data combinada.',
  },
  {
    id: 'alt-6',
    scenario: '6. Paciente demonstrou interesse em procedimento (toxina botulínica)',
    trigger: 'Buscou aplicação terapêutica e pausou após saber que exige avaliação prévia.',
    steps: [
      {
        timing: 'Dia 2',
        action: 'Esclarecer segurança da avaliação médica',
        script: 'Oi, [nome]! A consulta inicial garante que o Dr. Artelho avalie exatamente a indicação e segurança do procedimento para o seu caso. Posso tirar alguma dúvida sobre essa primeira etapa?',
      },
      {
        timing: 'Dia 4',
        action: 'Enviar vídeo educativo sobre o tratamento neurológico',
        script: 'Oi, [nome]! Separei um conteúdo educativo do Dr. Artelho sobre atuação neurológica com toxina botulínica para você conhecer melhor o trabalho dele: [Link do conteúdo].',
      },
    ],
    rule: 'Proibido prometer aplicação imediata ou preço fechado antes da avaliação presencial.',
  },
  {
    id: 'alt-7',
    scenario: '7. Solicitou informações, mas não respondeu ao primeiro atendimento',
    trigger: 'Mandou "Oi, quero saber sobre consulta" e sumiu após texto + áudio inicial.',
    steps: [
      {
        timing: 'Mesmo dia (tarde)',
        action: 'Checagem leve de recebimento',
        script: 'Oi, [nome]! Vi que não conseguimos conversar ainda hoje. Se preferir responder por texto em vez de áudio, fique super à vontade! Como posso te ajudar?',
      },
      {
        timing: 'Dia 3',
        action: 'Facilitar resposta com pergunta simples',
        script: 'Olá, [nome]! Tudo bem? Você ainda está procurando avaliação com neurologista em Rio Verde? Se sim, me avise para eu te passar as informações certinhas.',
      },
    ],
    rule: 'Alguns pacientes não podem ouvir áudio no trabalho; sempre ofereça opção de texto no retorno.',
  },
];

export const CH12_AUDIO_SCRIPTS: AudioScriptItem[] = [
  {
    id: 'aud-1',
    situation: '1. Primeiro atendimento',
    duration: '15 a 25s',
    toneOfVoice: 'Acolhedor, sorridente, ritmo calmo e claro',
    script:
      'Oi, [nome], tudo bem? Seja muito bem-vindo ao nosso atendimento! Antes de te passar as informações sobre a consulta, quero entender um pouquinho melhor o que você está precisando. Você está buscando atendimento para você ou para algum familiar? Pode me contar com tranquilidade, assim consigo te orientar da melhor forma.',
    usageTip: 'Enviar imediatamente após a primeira mensagem de texto de boas-vindas.',
  },
  {
    id: 'aud-2',
    situation: '2. Identificação da necessidade',
    duration: '15 a 20s',
    toneOfVoice: 'Atencioso, empático e interessado',
    script:
      'Entendi, [nome]! Obrigada por me explicar. Para que eu consiga te orientar direitinho sobre a consulta com o Dr. Artelho, você saberia me dizer se já faz algum acompanhamento hoje ou se essa seria uma primeira avaliação para esse sintoma?',
    usageTip: 'Evite tom de interrogatório; grave como uma conversa natural.',
  },
  {
    id: 'aud-3',
    situation: '3. Paciente inseguro ou com medo',
    duration: '20 a 30s',
    toneOfVoice: 'Sereno, pausado, transmitindo firmeza e cuidado',
    script:
      'Oi, [nome], imagino como esse momento gera apreensão, viu? Fique tranquilo quanto à recepção aqui no consultório. O atendimento do Dr. Artelho é bem individualizado, sem pressa, justamente para ouvir toda a sua história com calma e esclarecer suas dúvidas. Estou aqui para te ajudar no que precisar para esse agendamento.',
    usageTip: 'Nunca use termos alarmistas; sua voz deve acalmar a ansiedade.',
  },
  {
    id: 'aud-4',
    situation: '4. Paciente que não respondeu',
    duration: '15 a 20s',
    toneOfVoice: 'Leve, sem cobrança, disponível',
    script:
      'Oi, [nome], tudo bem? Aqui é a [nome da secretária], da equipe do Dr. Artelho. Passando rapidinho só para saber se você conseguiu ver minhas mensagens ou se prefere que eu te passe as informações resumidas por texto mesmo. Fico à disposição!',
    usageTip: 'Use no Dia 2 caso o primeiro texto não tenha gerado retorno.',
  },
  {
    id: 'aud-5',
    situation: '5. Paciente com objeção de preço',
    duration: '20 a 30s',
    toneOfVoice: 'Respeitoso, seguro, sem postura defensiva',
    script:
      'Compreendo perfeitamente você avaliar o investimento, [nome]. O atendimento particular permite que o Dr. Artelho conduza a consulta de maneira individualizada, analisando todo o histórico e os sintomas com a atenção que a neurologia exige. Se ajudar na organização, também temos opção no cartão. Se quiser, vejo as condições certinhas para você.',
    usageTip: 'Não fale o valor em reais no áudio apenas; deixe o valor registrado por escrito no texto.',
  },
  {
    id: 'aud-6',
    situation: '6. Paciente interessado em convênio',
    duration: '20 a 25s',
    toneOfVoice: 'Cordial, transparente e acolhedor',
    script:
      'Oi, [nome], tudo bem? Sobre o convênio, o Dr. Artelho atende exclusivamente particular mesmo, mas emitimos toda a documentação necessária caso o seu plano tenha opção de reembolso. Me conta um pouquinho o que você está precisando avaliar, porque mesmo assim posso te orientar da melhor maneira.',
    usageTip: 'Ideal para evitar que o paciente abandone a conversa ao ler "particular".',
  },
  {
    id: 'aud-7',
    situation: '7. Paciente que precisa conversar com familiares',
    duration: '15 a 25s',
    toneOfVoice: 'Compreensivo e colaborativo',
    script:
      'Claro, [nome]! Converse com sua família com toda tranquilidade, é uma decisão importante mesmo. Vou deixar tudo resumidinho por escrito aqui no WhatsApp para você poder mostrar para eles, e fico à disposição se surgir qualquer dúvida.',
    usageTip: 'Envie logo depois um resumo em texto com endereço, valor e cartão.',
  },
  {
    id: 'aud-8',
    situation: '8. Confirmação de consulta (reforço humanizado)',
    duration: '15 a 20s',
    toneOfVoice: 'Alegre, organizado e gentil',
    script:
      'Oi, [nome], tudo bem? Aqui é a [nome da secretária], do consultório do Dr. Artelho! Passando para lembrar da sua consulta amanhã e confirmar se está tudo certinho para recebermos você aqui no Centro Clínico VivStar. Qualquer imprevisto, me avise por aqui!',
    usageTip: 'Sempre acompanhe o texto com o horário exato por escrito para não haver erro.',
  },
  {
    id: 'aud-9',
    situation: '9. Reagendamento',
    duration: '15 a 25s',
    toneOfVoice: 'Zero julgamento, prestativo',
    script:
      'Oi, [nome], sem problema nenhum pelo imprevisto, viu? Agradeço muito por ter nos avisado! Já olhei a agenda aqui e quero buscar um novo horário que fique mais tranquilo para sua rotina. Prefere que seja ainda esta semana ou na próxima?',
    usageTip: 'Evite qualquer tom de repreensão; facilite a remarcação.',
  },
  {
    id: 'aud-10',
    situation: '10. Paciente insatisfeito',
    duration: '20 a 35s',
    toneOfVoice: 'Muito calmo, empático, voz firme porém gentil',
    script:
      'Oi, [nome], entendo perfeitamente a sua chateação e agradeço por ter compartilhado isso conosco. Peço desculpas pelo transtorno que você sentiu. Quero resolver isso da melhor forma possível para você — me confirma rapidinho qual foi o ponto principal para eu já encaminhar a solução aqui.',
    usageTip: 'Áudio bem gravado desarma conflitos de texto com muita rapidez.',
  },
  {
    id: 'aud-11',
    situation: '11. Agradecimento após atendimento',
    duration: '15 a 20s',
    toneOfVoice: 'Caloroso e sincero',
    script:
      'Oi, [nome], tudo bem? Em nome de toda a equipe e do Dr. Artelho, quero agradecer pela confiança em nosso atendimento ontem! Esperamos que você tenha se sentido bem acolhido. Seguimos à disposição por aqui para o que precisar!',
    usageTip: 'Excelente toque de relacionamento 24h após a primeira consulta.',
  },
];

export const CH13_INSTAGRAM_LIBRARY_GUIDE = [
  {
    tema: 'Doença de Parkinson',
    quandoEnviar: 'Paciente/familiar em dúvida no D3 ou aguardando decisão familiar.',
    objetivo: 'Mostrar domínio técnico humano e explicar importância do acompanhamento.',
  },
  {
    tema: 'Tremores / Tremor Essencial',
    quandoEnviar: 'Lead que relatou tremor nas mãos e está comparando opções.',
    objetivo: 'Educar sobre diferença entre causas de tremor e necessidade de avaliação.',
  },
  {
    tema: 'Distonias / Blefaroespasmo / Espasmo Hemifacial',
    quandoEnviar: 'Pacientes com contrações involuntárias sem diagnóstico definido.',
    objetivo: 'Gerar identificação ("ele entende exatamente o que eu sinto").',
  },
  {
    tema: 'Espasticidade pós-AVC',
    quandoEnviar: 'Cuidadores buscando qualidade de vida pós-AVC.',
    objetivo: 'Demonstrar possibilidades terapêuticas individualizadas.',
  },
  {
    tema: 'Toxina Botulínica na Neurologia',
    quandoEnviar: 'Interessados em procedimento que precisam entender a indicação clínica.',
    objetivo: 'Esclarecer uso terapêutico sério, distante de estética.',
  },
  {
    tema: 'Enxaqueca',
    quandoEnviar: 'Leads com dores frequentes buscando prevenção.',
    objetivo: 'Educar que dor frequente tem investigação e manejo especializado.',
  },
  {
    tema: 'Apresentação Institucional / Consultório VivStar',
    quandoEnviar: 'Lead frio de tráfego pago ou paciente de outra cidade.',
    objetivo: 'Humanizar o médico e dar segurança sobre o ambiente físico.',
  },
];

export const CH14_CRM_TAGS = [
  { group: 'Origem', tags: ['Novo contato', 'Instagram', 'Facebook', 'Google', 'Indicação', 'Tráfego pago'] },
  { group: 'Andamento Comercial', tags: ['Em atendimento', 'Aguardando resposta', 'Consulta apresentada'] },
  { group: 'Objeções Mapeadas', tags: ['Objeção de convênio', 'Objeção de valor'] },
  { group: 'Agenda', tags: ['Aguardando confirmação', 'Consulta agendada', 'Consulta confirmada', 'Reagendamento'] },
  { group: 'Ciclo de Vida e Encerramento', tags: ['Paciente ativo', 'Retorno', 'Paciente inativo', 'Atendimento encerrado', 'Não deseja receber contatos'] },
];

export const CH15_LOGISTICS_SCRIPTS = [
  {
    title: 'Envio de localização',
    script: 'Oi, [nome]! Segue a localização exata do Centro Clínico VivStar aqui em Rio Verde/GO para facilitar seu trajeto no dia da consulta:\n\n[Endereço confirmado pela clínica]\n\nQualquer dúvida para chegar, é só nos chamar!',
  },
  {
    title: 'Paciente que mora em outra cidade',
    script: 'Que bom receber você de fora da cidade, [nome]! Para organizar sua viagem com tranquilidade, recomenda-se chegar com cerca de 15 minutos de antecedência ao Centro Clínico VivStar ([Endereço confirmado pela clínica]). Se precisar de alguma referência de acesso na cidade, posso te ajudar!',
  },
  {
    title: 'Paciente que precisa de acompanhante',
    script: 'Perfeito, [nome]! A presença de um acompanhante é sempre muito bem-vinda e muitas vezes ajuda bastante durante a avaliação neurológica. Já deixarei registrado para recebermos vocês dois com conforto.',
  },
  {
    title: 'Paciente com mobilidade reduzida',
    script: 'Obrigada por nos avisar sobre a mobilidade, [nome]! Vamos deixar tudo preparado para facilitar a recepção aqui no Centro Clínico VivStar. Caso precise de alguma orientação sobre acesso ou elevador ao chegar, pode nos enviar mensagem da portaria mesmo.',
  },
  {
    title: 'Paciente solicita mudança de horário',
    script: 'Claro, [nome]! Vamos verificar uma opção melhor para você. No mesmo dia temos [opção] ou, se preferir outro dia, tenho [data/horário]. Qual deles fica melhor para ajustarmos?',
  },
  {
    title: 'Paciente avisa que chegará atrasado',
    script: 'Obrigada por avisar, [nome]! Vou verificar imediatamente como está a sequência da agenda do Dr. Artelho para confirmar se conseguimos encaixar sua entrada com segurança ou se será mais tranquilo reorganizar o horário para você não ser atendido com pressa.',
  },
  {
    title: 'Paciente deseja cancelar',
    script: 'Entendi, [nome]. Obrigada por nos avisar! Gostaria que eu verificasse uma nova data para você? Posso buscar um horário que fique mais confortável para sua rotina.',
  },
  {
    title: 'Paciente não compareceu (No-show)',
    script: 'Oi, [nome]! Tudo bem? Percebemos que você não conseguiu comparecer à consulta de hoje e gostaríamos de saber se está tudo bem. Caso precise, posso verificar uma nova disponibilidade para seu atendimento.',
  },
  {
    title: 'Paciente precisa reagendar após imprevisto',
    script: 'Sem problemas, [nome], imprevistos acontecem! Para mantermos sua avaliação em dia, prefere reagendar para o período da manhã ou da tarde na próxima semana?',
  },
];

export const CH17_ACTIVE_PATIENT_GUIDES = [
  {
    demand: 'Agendamento de retorno',
    protocol: 'Verificar prazo indicado pelo Dr. Artelho na última consulta e confirmar política de retorno da clínica antes de marcar.',
    script: 'Olá, [nome]! Que bom falar com você! Vou verificar a agenda no período indicado pelo Dr. Artelho para o seu retorno. Prefere manhã ou tarde?',
  },
  {
    demand: 'Envio de exames',
    protocol: 'Receber em PDF/imagem legível apenas nos canais autorizados, confirmar recebimento e encaminhar internamente conforme protocolo médico.',
    script: 'Recebido, [nome]! Vou encaminhar seus exames conforme nosso protocolo de atendimento para análise médica. Assim que tivermos um retorno, entraremos em contato.',
  },
  {
    demand: 'Solicitação de documentos / laudos / atestados',
    protocol: 'Registrar exatamente qual documento o paciente solicita e o prazo administrativo estabelecido pelo consultório.',
    script: 'Entendi, [nome]! Vou registrar sua solicitação de documento junto à equipe médica e te aviso assim que estiver pronto para retirada ou envio autorizado.',
  },
  {
    demand: 'Renovação de receita',
    protocol: 'Solicitar foto legível da receita anterior ou nome completo das medicações em uso; nunca prometer liberação automática sem validação do médico.',
    script: 'Olá, [nome]! Pode me enviar o nome ou foto da sua receita atual para eu encaminhar sua solicitação de renovação ao Dr. Artelho? Assim que houver retorno, te aviso por aqui.',
  },
  {
    demand: 'Dúvidas sobre medicamentos',
    protocol: 'A secretária NUNCA orienta dose, horário ou suspensão. Encaminhar integralmente ao protocolo médico.',
    script: 'Olá, [nome]! Como essa dúvida envolve medicação, vou encaminhar imediatamente para orientação do Dr. Artelho conforme nosso protocolo. Retorno assim que ele avaliar.',
  },
  {
    demand: 'Relato de efeitos adversos',
    protocol: 'Prioridade máxima. Registrar exatamente o sintoma relatado e sinalizar o médico imediatamente. Se houver sinais graves (falta de ar, edema, reação aguda), orientar pronto-socorro.',
    script: 'Obrigada por nos informar imediatamente, [nome]. Vou repassar esse relato com prioridade ao Dr. Artelho para orientação segura. Caso sinta algum sintoma intenso ou urgente agora, procure atendimento médico imediato.',
  },
  {
    demand: 'Pedido para falar diretamente com o médico',
    protocol: 'Acolher a solicitação, perguntar o assunto para triagem e explicar que o médico está em atendimento clínico, garantindo o encaminhamento da mensagem.',
    script: 'Compreendo, [nome]! O Dr. Artelho está em atendimento em consultório agora, mas pode me adiantar o motivo para que eu registre no protocolo prioritário e ele possa retornar assim que possível?',
  },
  {
    demand: 'Reagendamento de paciente em tratamento contínuo',
    protocol: 'Priorizar encaixe próximo para não interromper a continuidade terapêutica.',
    script: 'Claro, [nome]! Como você está em acompanhamento contínuo, vou buscar as primeiras opções disponíveis na agenda para não atrasar seu cuidado.',
  },
  {
    demand: 'Contato de familiares e cuidadores',
    protocol: 'Verificar autorização de comunicação com aquele familiar no cadastro (LGPD) antes de compartilhar qualquer dado clínico.',
    script: 'Olá, [nome]! Recebi sua solicitação referente ao acompanhamento de [nome do paciente]. Vou verificar conforme nosso protocolo e já te retorno.',
  },
  {
    demand: 'Acompanhamento de doenças crônicas',
    protocol: 'Manter atenção gentil a retornos periódicos autorizados para evitar abandono de tratamento.',
    script: 'Olá, [nome]! Passando para saber como você está e lembrar que estamos à disposição caso já queira organizar seu próximo acompanhamento com o Dr. Artelho.',
  },
  {
    demand: 'Tratamento com toxina botulínica (intervalos)',
    protocol: 'Controlar previsão de reaplicação conforme janela clínica indicada pelo médico, lembrando o paciente próximo à data quando autorizado.',
    script: 'Olá, [nome]! Tudo bem? Conforme a previsão do seu acompanhamento terapêutico, estamos próximos do período indicado pelo Dr. Artelho. Gostaria que eu verificasse os horários disponíveis?',
  },
];

export const CH20_DIFFICULT_PATIENTS = [
  {
    profile: '1. Paciente irritado',
    cnvStrategy: 'Validar a emoção sem absorver o ataque; manter tom baixo e objetivo.',
    script: 'Entendo sua insatisfação, [nome], e sinto muito por esse desconforto. Quero te ajudar a resolver da forma mais rápida possível. Como posso ajustar isso agora?',
  },
  {
    profile: '2. Paciente impaciente / apressado',
    cnvStrategy: 'Ir direto ao ponto com clareza estruturada em tópicos curtos.',
    script: 'Claro, [nome]! Vou ser bem objetiva para agilizar para você: atendimento particular no Centro Clínico VivStar, valor R$ [valor] (cartão disponível), próximas vagas em [data 1] ou [data 2]. Qual prefere?',
  },
  {
    profile: '3. Insatisfeito com o valor',
    cnvStrategy: 'Acolher o impacto financeiro sem justificar com desculpas ou diminuir o trabalho médico.',
    script: 'Compreendo perfeitamente, [nome]. O valor reflete uma avaliação neurológica individualizada e dedicada ao seu histórico. Caso ajude, temos opção de cartão. Ficamos à disposição se decidir seguir.',
  },
  {
    profile: '4. Reclama da demora na resposta',
    cnvStrategy: 'Assumir responsabilidade com elegância, pedir desculpa breve e resolver imediatamente.',
    script: 'Peço desculpas pela demora no retorno, [nome]! Estávamos em fluxo intenso de atendimento aqui na recepção. Já estou com você agora — como posso te ajudar?',
  },
  {
    profile: '5. Reclama do atendimento anterior',
    cnvStrategy: 'Ouvir sem rebater, agradecer o alerta e escalar para melhoria interna.',
    script: 'Obrigada por nos sinalizar isso com transparência, [nome]. Levamos sua experiência muito a sério e já vou registrar esse ponto para correção imediata. O que precisa hoje para seguirmos bem?',
  },
  {
    profile: '6. Solicita desconto insistentemente',
    cnvStrategy: 'Manter postura serena, repetir o padrão ético da clínica sem atrito.',
    script: 'Entendo seu pedido, [nome], porém o valor da consulta é padronizado em R$ [valor] para todos os pacientes e não temos autorização para descontos. Podemos facilitar via cartão conforme as condições da clínica.',
  },
  {
    profile: '7. Envia dezenas de mensagens picadas',
    cnvStrategy: 'Ler tudo primeiro, resumir os pontos em uma única resposta organizada.',
    script: 'Olá, [nome]! Li todas as suas mensagens com atenção. Para facilitar, vou te responder tudo em ordem aqui: 1) ... 2) ... 3) ... Ficou claro assim?',
  },
  {
    profile: '8. Exige falar diretamente com o médico antes da consulta',
    cnvStrategy: 'Explicar com respeito os limites do atendimento médico em consultório e oferecer agendamento.',
    script: 'Compreendo seu desejo de falar diretamente com o Dr. Artelho, [nome]. Durante o expediente ele está em consultas presenciais dedicadas a outros pacientes. Para avaliar seu caso com segurança, o caminho indicado é a consulta — posso ver os horários mais próximos?',
  },
  {
    profile: '9. Dificuldades de compreensão',
    cnvStrategy: 'Frases curtas, palavras simples, listas numeradas e confirmação de entendimento.',
    script: 'Vou explicar bem devagar para ficar bem fácil, [nome]:\n1. A consulta é particular.\n2. O endereço é no VivStar.\n3. Temos horário quinta às 10h.\nConseguiu entender certinho ou quer que eu mande um áudio explicando?',
  },
  {
    profile: '10. Dificuldades de comunicação (fala/escrita ou déficit auditivo)',
    cnvStrategy: 'Adaptar imediatamente o canal (preferir texto escrito para déficit auditivo; respeitar áudios do paciente).',
    script: 'Fique totalmente à vontade para se comunicar como for mais fácil para você, [nome] — por texto, áudio ou com ajuda de um familiar. Estou lendo tudo com atenção e sem pressa.',
  },
  {
    profile: '11. Paciente idoso',
    cnvStrategy: 'Paciência redobrada, clareza visual, confirmação escrita dos dados essenciais e acolhimento afetivo.',
    script: 'Que prazer falar com você, [nome]! Vou escrever tudo bem certinho e separado aqui para ficar fácil de consultar depois. Tem algum familiar que vai te acompanhar no dia?',
  },
  {
    profile: '12. Familiar muito preocupado ou ansioso',
    cnvStrategy: 'Validar o amor e a preocupação do cuidador; oferecer previsibilidade do passo a passo.',
    script: 'Imagino o quanto você está preocupado querendo o melhor para [familiar], [nome]. Dê um passo de cada vez: vamos organizar essa avaliação com o Dr. Artelho para vocês terem clareza e orientação segura.',
  },
  {
    profile: '13. Paciente com medo de receber um diagnóstico',
    cnvStrategy: 'Acolher o medo sem banalizar ("não vai ser nada") e sem pressão comercial.',
    script: 'É muito natural sentir receio antes de investigar sintomas neurológicos, [nome]. O Dr. Artelho conduz a consulta com muita escuta e clareza, respeitando o seu tempo. Quando você se sentir pronto para agendar, estarei aqui.',
  },
  {
    profile: '14. Paciente com dificuldades motoras para digitar',
    cnvStrategy: 'Facilitar que envie áudio curto ou receba ligação rápida autorizada.',
    script: 'Se for mais confortável para você, [nome], pode me enviar áudio ou podemos resolver por ligação rapidinha — o que exigir menos esforço para suas mãos!',
  },
  {
    profile: '15. Paciente demonstrando sofrimento emocional ou choro',
    cnvStrategy: 'Pausar qualquer roteiro comercial; oferecer acolhimento humano puro e escuta respeitosa.',
    script: 'Sinto muito que você esteja passando por um momento tão difícil, [nome]. Respire com calma. Não precisamos correr com nada aqui; estou te ouvindo com todo respeito. Quando quiser, posso te explicar com tranquilidade como podemos te receber no consultório.',
  },
];

export const CH23_KPIS = [
  { name: 'Total de novos contatos', formula: 'Contagem absoluta de leads novos no período', purpose: 'Mede volume total de demanda recebida.' },
  { name: 'Contatos de tráfego pago', formula: 'Etiqueta "Tráfego pago" (Meta/Google Ads)', purpose: 'Avalia volume entregue pelas campanhas.' },
  { name: 'Contatos do Instagram', formula: 'Etiqueta "Instagram" (orgânico + anúncios)', purpose: 'Mede atração de conteúdo e perfil.' },
  { name: 'Contatos do Google', formula: 'Etiqueta "Google" (Pesquisa / Perfil da Empresa)', purpose: 'Mede busca ativa de alta intenção.' },
  { name: 'Tempo médio de 1ª resposta', formula: 'Soma dos tempos até 1º contato ÷ Total de leads', purpose: 'Monitora o cumprimento da meta de 5 min.' },
  { name: 'Quantidade de pacientes respondidos', formula: 'Leads que receberam resposta humana efetiva', purpose: 'Garante zero abandono de mensagens.' },
  { name: 'Consultas agendadas', formula: 'Total de novos agendamentos confirmados na semana', purpose: 'Resultado comercial direto do atendimento.' },
  { name: 'Taxa de conversão em agendamentos', formula: 'Consultas agendadas ÷ Total de novos contatos × 100', purpose: 'Eficiência real da condução comercial.' },
  { name: 'Consultas realizadas', formula: 'Pacientes que efetivamente compareceram', purpose: 'Receita e entrega clínica real.' },
  { name: 'Taxa de comparecimento', formula: 'Consultas realizadas ÷ Consultas agendadas para o período × 100', purpose: 'Eficácia das confirmações D-1 e preparo.' },
  { name: 'Taxa de cancelamento', formula: 'Consultas canceladas ÷ Consultas agendadas × 100', purpose: 'Identifica falhas de comprometimento ou agenda.' },
  { name: 'Taxa de faltas (No-show)', formula: 'Faltas sem aviso ÷ Consultas agendadas × 100', purpose: 'Mede rigor do protocolo de confirmação.' },
  { name: 'Contatos recuperados por cadência', formula: 'Agendados após silêncio inicial (D2–D7)', purpose: 'Mostra valor da persistência ética.' },
  { name: 'Taxa de recuperação', formula: 'Contatos recuperados ÷ Contatos submetidos à cadência × 100', purpose: 'Eficiência dos fluxos de acompanhamento.' },
  { name: 'Principais objeções', formula: 'Contagem por motivo (Convênio, Valor, Distância, Família)', purpose: 'Alimenta ajustes de campanha na Skale Marketing.' },
  { name: 'Motivos de perda', formula: 'Registro objetivo ao encerrar atendimento no CRM', purpose: 'Separa problema de tráfego vs atendimento.' },
  { name: 'Reagendamentos e Retornos ativos', formula: 'Consultas remarcadas + retornos de pacientes da base', purpose: 'Mede retenção e recuperação de agenda.' },
];
