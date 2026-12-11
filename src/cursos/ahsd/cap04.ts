// Capítulo 4 — Aspectos neuropsicológicos na avaliação da superdotação
// (Terezinha Adriana D'Oliveira Custodio, Wyllyan Jukoski Camargo), pp. 53–60. Paráfrase fiel ao livro.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap04';

const C = 4;

export const blocosCap04: Bloco[] = [
  { id: 'c4-b1', capitulo: C, titulo: 'O olhar da neuropsicologia' },
  { id: 'c4-b2', capitulo: C, titulo: 'Como se avalia' },
  { id: 'c4-b3', capitulo: C, titulo: 'O cérebro superdotado' },
  { id: 'c4-b4', capitulo: C, titulo: 'Neuroplasticidade e conclusões' },
];

export const unidadesCap04: Unidade[] = [
  // ───────────── Bloco 1 (pp. 53–54)
  {
    id: 'c4-u01', capitulo: C, bloco: 'c4-b1', tipo: 'conteudo', minutos: 3, paginas: '53',
    titulo: 'Mais que um número de QI',
    trecho: { de: 'c4-p01', ate: 'c4-p03' },
    texto: [
      'O capítulo parte de uma ideia: a superdotação **vai além do QI** e envolve aspectos **neuropsicológicos, sociais, educacionais e emocionais**.',
      'Na neuropsicologia, a inteligência é um **construto complexo**: um conjunto de **funções cognitivas** cuja expressão se liga a **diferenças anatômicas e funcionais** no cérebro.',
      'O roteiro dos autores: funções neuropsicológicas ligadas à superdotação, **instrumentos de avaliação**, **diferenças no cérebro** e o papel da **neuroplasticidade**.',
      'A **neuropsicologia** fica na fronteira entre psicologia e neurociências. Estuda como o funcionamento do cérebro se relaciona com processos **cognitivos, emocionais e comportamentais**, e como lesões ou alterações podem modificá-los.',
    ],
    questoes: Q['c4-u01'],
  },
  {
    id: 'c4-u02', capitulo: C, bloco: 'c4-b1', tipo: 'conteudo', minutos: 3, paginas: '53',
    titulo: 'Desenvolvimento acelerado ou diferente',
    trecho: { de: 'c4-p04', ate: 'c4-p04' },
    texto: [
      'A **neuropsicologia do desenvolvimento** acompanha como as funções cognitivas evoluem na infância e na adolescência. Ela permite identificar padrões **acelerados** ou **qualitativamente distintos**, como os da superdotação, que o livro inclui entre as condições **neuroatípicas**.',
      'Uma avaliação neuropsicológica detalhada pode revelar **perfis** com desempenho elevado em áreas como:',
      '- **memória de trabalho**;',
      '- **velocidade de processamento**;',
      '- **raciocínio lógico-matemático**;',
      '- **linguagem**.',
      'Os autores destacam o valor da **identificação precoce**.',
    ],
    questoes: Q['c4-u02'],
  },
  {
    id: 'c4-u03', capitulo: C, bloco: 'c4-b1', tipo: 'conteudo', minutos: 4, paginas: '54',
    titulo: 'Intensidade não é distúrbio',
    trecho: { de: 'c4-p05', ate: 'c4-p06' },
    texto: [
      'A neuropsicologia também ajuda a entender as **sobre-excitabilidades** (reações mais intensas que o comum), que, **conforme o contexto**, podem gerar vulnerabilidades.',
      'Ponto importante: emoções intensas, como **empatia, compaixão e angústia existencial**, **não sinalizam distúrbio**. Para os autores, são base para **crescimento psicológico e moral**. A pessoa processa estímulos com mais profundidade e precisa de ambientes **estimulantes e adaptativos**.',
      'Ao mesmo tempo, ter desempenho acima da média em algumas áreas **não protege** de dificuldades emocionais, **desregulação da atenção** ou **assimetrias cognitivas** (forças e fraquezas desiguais), que afetam a vida escolar e social.',
      'Por isso a avaliação neuropsicológica serve para **mapear recursos e desafios**, orientando tanto o **desenvolvimento** do potencial quanto a **prevenção** de riscos psicossociais.',
    ],
    questoes: Q['c4-u03'],
  },
  {
    id: 'c4-u04', capitulo: C, bloco: 'c4-b1', tipo: 'conteudo', minutos: 3, paginas: '54',
    titulo: 'Memória e atenção',
    trecho: { de: 'c4-p07', ate: 'c4-p07' },
    texto: [
      'O livro associa a superdotação a um **perfil neuropsicológico** em que se destacam **memória, atenção e criatividade**.',
      '- **Memória**: crianças intelectualmente superdotadas tendem a ser mais eficientes na **memória explícita**, com conectividade cerebral diferenciada em estruturas ligadas ao **aprendizado declarativo** (fatos e conceitos) e à resolução de problemas complexos.',
      '- **Atenção**: há vantagens em tarefas de **alternância e controle atencional**.',
      'A ressalva dos autores: essas crianças **podem não se destacar em todos** os aspectos da **função executiva**. Ser superdotado não significa ser bom em tudo.',
    ],
    questoes: Q['c4-u04'],
  },
  {
    id: 'c4-u05', capitulo: C, bloco: 'c4-b1', tipo: 'conteudo', minutos: 3, paginas: '54',
    titulo: 'A criatividade como orquestra',
    trecho: { de: 'c4-p08', ate: 'c4-p08' },
    texto: [
      'A imagem do livro: na superdotação, a criatividade funciona como uma **orquestra cerebral refinada**.',
      'Duas regiões aparecem como "maestros":',
      '- o **córtex orbitofrontal**, atrás da testa;',
      '- o **giro angular**, perto da parte de trás da cabeça.',
      'Trabalhando juntas, elas permitem **equilibrar a enxurrada de ideias com foco e controle**, transformando pensamentos fora do comum em **soluções inovadoras e relevantes**.',
    ],
    questoes: Q['c4-u05'],
  },
  {
    id: 'c4-a1', capitulo: C, bloco: 'c4-b1', tipo: 'aplicacao', minutos: 5, paginas: '53–54',
    titulo: 'Aplicação: o "bom em tudo"',
    texto: [
      'Situação: uma criança lê muito acima da idade e resolve problemas de lógica com facilidade, mas esquece as tarefas, se perde nas etapas de um trabalho longo e se desorganiza com a mochila. Um parente diz: "Com essa cabeça, é preguiça."',
      'Use o bloco: o que o livro diz sobre **função executiva** e sobre **assimetrias cognitivas**? Faz sentido esperar desempenho alto em todas as áreas?',
      'E a intensidade emocional: o bloco a trata como problema ou como base de crescimento, conforme o ambiente?',
    ],
    questoes: Q['c4-a1'],
    reflexao: 'Em que área uma criança da sua casa se destaca e em qual ela tropeça? Você costuma ler o tropeço como "falta de vontade"?',
  },

  // ───────────── Bloco 2 (pp. 54–57)
  {
    id: 'c4-u06', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 4, paginas: '54–55',
    titulo: 'Os testes mais usados',
    trecho: { de: 'c4-p09', ate: 'c4-p10' },
    texto: [
      'A avaliação usa **instrumentos padronizados** que medem diferentes domínios cognitivos. Os citados:',
      '- **WISC-IV** (escala Wechsler para crianças): estima o **QI total** e índices específicos, como memória de trabalho e velocidade de processamento;',
      '- **Matrizes Progressivas de Raven**: especialmente úteis para medir a **inteligência fluida**;',
      '- **WAIS-III**: o padrão-ouro para **adultos**.',
      'Usados em conjunto, dentro de uma avaliação abrangente, eles mostram a **heterogeneidade** entre crianças superdotadas e ajudam a **distinguir** superdotação de dificuldades associadas, como **transtornos de aprendizagem**, que podem confundir o quadro.',
    ],
    questoes: Q['c4-u06'],
  },
  {
    id: 'c4-u07', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 3, paginas: '55',
    titulo: 'O que o avaliador observa',
    trecho: { de: 'c4-p11', ate: 'c4-p11' },
    texto: [
      'Além das respostas certas e erradas, o avaliador registra **aspectos qualitativos**:',
      '- a **responsividade** do paciente;',
      '- se ele **reconhece os próprios erros**;',
      '- as **respostas emocionais**;',
      '- o **jeito de executar** as tarefas.',
      'A frase que resume: uma avaliação bem-feita **vai muito além da aplicação de testes**.',
    ],
    questoes: Q['c4-u07'],
  },
  {
    id: 'c4-u08', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 4, paginas: '55',
    titulo: 'A Teoria CHC',
    trecho: { de: 'c4-p12', ate: 'c4-p12' },
    texto: [
      'A avaliação neuropsicológica se orienta pela **Teoria de Cattell-Horn-Carroll (CHC)** das habilidades cognitivas: uma visão **multidimensional** com **dez fatores**.',
      'Entre eles: inteligência **fluida** (raciocinar diante do novo), inteligência **cristalizada** (conhecimento acumulado), conhecimento quantitativo, leitura e escrita, memória de curto prazo, processamento visual e auditivo, armazenamento e recuperação a longo prazo, velocidade de processamento e tempo de decisão e reação.',
      'Esses fatores se ligam a domínios como **linguagem, raciocínio, memória, percepção, produção de ideias** e rendimento acadêmico.',
    ],
    questoes: Q['c4-u08'],
  },
  {
    id: 'c4-u09', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 4, paginas: '55',
    titulo: 'Olhar os índices, não só o total',
    trecho: { de: 'c4-p13', ate: 'c4-p13' },
    texto: [
      'A CHC substituiu a visão **unidimensional** que dominou os primeiros testes. As escalas Wechsler se baseiam nela e fornecem o QI total e outros índices.',
      'O ponto prático: o QI é **multidimensional**, então é preciso **analisar os índices separadamente**:',
      '- **Compreensão Verbal**: inteligência **cristalizada**;',
      '- **Organização Perceptual**: inteligência **fluida**;',
      '- **Memória Operacional** e **Velocidade de Processamento**: índices de **desempenho**.',
      'Um QI total sozinho pode esconder um perfil muito desigual entre esses índices.',
    ],
    questoes: Q['c4-u09'],
  },
  {
    id: 'c4-u10', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 3, paginas: '55–56',
    titulo: 'O teste é só uma peça',
    trecho: { de: 'c4-p14', ate: 'c4-p14' },
    texto: [
      'Testes de inteligência são de **uso restrito do psicólogo**. Mas um bom avaliador faz mais que aplicar e pontuar: a **observação** e o **raciocínio clínico** são fundamentais.',
      'O teste de QI é **essencial**, mas é **um dos instrumentos** da bateria e **não deve ser usado isoladamente**: outras funções também precisam ser avaliadas para entender o funcionamento da pessoa como um todo.',
    ],
    questoes: Q['c4-u10'],
  },
  {
    id: 'c4-u11', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 5, paginas: '56',
    titulo: 'A bateria completa',
    trecho: { de: 'c4-p15', ate: 'c4-p17' },
    texto: [
      'Além da inteligência e dos domínios não executivos (visuoespacial, memória, linguagem), a avaliação inclui **funções executivas**, **personalidade** e informações de **entrevistas, questionários** e relatórios de outros profissionais que acompanham a pessoa.',
      'O objetivo é um **enfoque multidimensional** e resultados **ecologicamente válidos**, isto é, que tenham relação clara com o comportamento da pessoa **na vida real** e permitam recomendações úteis.',
      'O processo termina com **laudo** e **devolutiva**, e os **encaminhamentos** são essenciais.',
      'A **Tabela 1** (veja a imagem no texto original) lista instrumentos padrão-ouro por função: inteligência, memórias, linguagem, atenção, funções executivas, personalidade e criatividade. Não é preciso decorar as siglas; o útil é perceber **quantas dimensões** entram numa avaliação séria.',
    ],
    questoes: Q['c4-u11'],
  },
  {
    id: 'c4-u12', capitulo: C, bloco: 'c4-b2', tipo: 'conteudo', minutos: 3, paginas: '57',
    titulo: 'Quem avalia, quando e como',
    trecho: { de: 'c4-p18', ate: 'c4-p18' },
    texto: [
      'Pontos práticos do livro:',
      '- quem identifica é o **psicólogo especialista em neuropsicologia**;',
      '- a avaliação é possível dos **2 anos e 6 meses aos 89 anos**;',
      '- o ambiente deve **minimizar interferências** (sons, estímulos visuais) e o profissional precisa estabelecer **bom vínculo (rapport)** com o avaliado;',
      '- na **dupla excepcionalidade**, além dos instrumentos e da observação, é necessário **encaminhar** a profissionais da área médica (neurologista ou psiquiatra) para o diagnóstico da outra condição.',
    ],
    questoes: Q['c4-u12'],
  },
  {
    id: 'c4-a2', capitulo: C, bloco: 'c4-b2', tipo: 'aplicacao', minutos: 6, paginas: '54–57',
    titulo: 'Aplicação: ler um laudo em casa',
    texto: [
      'Situação: uma família recebe um laudo com QI total "na média alta". Os pais ficam decepcionados ("então não é superdotado"). Lendo com calma, veem que o índice de Compreensão Verbal está muito alto e o de Velocidade de Processamento bem mais baixo, e que o laudo traz observações sobre perfeccionismo e frustração durante as tarefas.',
      'Use o bloco: por que o livro manda **olhar os índices separadamente**? O que a parte **qualitativa** do laudo acrescenta?',
      'Que perguntas faria na **devolutiva**? Este exercício não substitui a conversa com o profissional que avaliou.',
    ],
    questoes: Q['c4-a2'],
    reflexao: 'Se uma criança da sua casa passasse por avaliação, o que você gostaria que o laudo respondesse além do número?',
  },

  // ───────────── Bloco 3 (pp. 57–58)
  {
    id: 'c4-u13', capitulo: C, bloco: 'c4-b3', tipo: 'conteudo', minutos: 4, paginas: '57',
    titulo: 'O cérebro, em versão simples',
    trecho: { de: 'c4-p19', ate: 'c4-p21' },
    texto: [
      'Os autores simplificam de propósito. O cérebro é como uma **teia de conexões**, em que cada ponto tem suas especificidades.',
      'Anatomia básica, com a imagem de uma **laranja**:',
      '- dois **hemisférios** (esquerdo e direito), como duas metades;',
      '- quatro **lobos**: frontal, parietal, temporal e occipital;',
      '- uma cobertura, o **córtex** (do latim, "casca").',
      'É no córtex, e abaixo dele, que se forma o nosso "eu": atenção, criatividade, emoções, linguagem, memória, pensamento, sentidos, planejamento e decisão.',
    ],
    questoes: Q['c4-u13'],
  },
  {
    id: 'c4-u14', capitulo: C, bloco: 'c4-b3', tipo: 'conteudo', minutos: 3, paginas: '57–58',
    titulo: 'Como se vê o cérebro trabalhando',
    trecho: { de: 'c4-p22', ate: 'c4-p23' },
    texto: [
      'As diferenças em cérebros superdotados são conhecidas graças a **tecnologias de imagem**, em uso sobretudo desde os anos **1970**.',
      'A mais usada hoje é a **ressonância magnética funcional (RMF)**: um campo magnético forte detecta o **oxigênio no sangue** (o ferro do sangue é a chave). A área que trabalha mais recebe mais sangue e **aparece em evidência**, mostrando o que está mais ativo quando a pessoa pensa ou age.',
    ],
    questoes: Q['c4-u14'],
  },
  {
    id: 'c4-u15', capitulo: C, bloco: 'c4-b3', tipo: 'conteudo', minutos: 4, paginas: '58',
    titulo: 'O achado surpreendente de Haier',
    trecho: { de: 'c4-p24', ate: 'c4-p25' },
    texto: [
      'Em **1988**, o psicólogo **Richard Haier** perguntou: **onde está a inteligência no cérebro?** Usando **PET scan**, comparou a atividade cerebral de voluntários fazendo o **teste de Raven** com a de um grupo controle numa tarefa simples de atenção.',
      'A expectativa era: pessoas mais inteligentes **gastariam mais energia** para pensar.',
      'O resultado foi o **contrário**: quem pontuava mais no teste mostrava **menor atividade** cerebral (consumo de glicose) nas regiões mais ativas durante a tarefa.',
    ],
    questoes: Q['c4-u15'],
  },
  {
    id: 'c4-u16', capitulo: C, bloco: 'c4-b3', tipo: 'conteudo', minutos: 3, paginas: '58',
    titulo: 'Cérebro eficiente',
    trecho: { de: 'c4-p26', ate: 'c4-p26' },
    texto: [
      'A interpretação: **cérebros mais eficientes consomem menos energia** em tarefas complexas. Pessoas mais inteligentes resolvem problemas com menos **"esforço" neural** e menos custo metabólico.',
      'Outros estudos mostram que, **com a prática**, o cérebro fica mais eficiente e econômico. Essa capacidade de se autoajustar e aprender é a **neuroplasticidade**, tema do bloco seguinte.',
    ],
    questoes: Q['c4-u16'],
  },
  {
    id: 'c4-u17', capitulo: C, bloco: 'c4-b3', tipo: 'conteudo', minutos: 3, paginas: '58',
    titulo: 'As "rodovias neurais" (P-FIT)',
    trecho: { de: 'c4-p27', ate: 'c4-p27' },
    texto: [
      '**Jung e Haier** propuseram a **Teoria de Integração Parieto-Frontal (P-FIT)**: a inteligência surge da **comunicação eficiente** entre duas regiões:',
      '- o **córtex parietal**, que integra informações sensoriais e memória;',
      '- o **córtex frontal**, encarregado de planejamento e raciocínio complexo.',
      'Elas se ligam por feixes de **substância branca**, como o **fascículo arqueado**, que funcionam como **"rodovias neurais"**. Em superdotados, essa via parece **mais sensível e reativa**.',
    ],
    questoes: Q['c4-u17'],
  },
  {
    id: 'c4-a3', capitulo: C, bloco: 'c4-b3', tipo: 'aplicacao', minutos: 5, paginas: '57–58',
    titulo: 'Aplicação: "ele nem estuda e tira 10"',
    texto: [
      'Situação: um irmão comenta, irritado: "Ele nem se esforça e acerta tudo; eu estudo horas." Os pais não sabem o que responder sem diminuir nenhum dos dois.',
      'Use o bloco: o que o achado de **Haier** diz sobre esforço neural e eficiência? E o que o bloco diz sobre a **prática** tornar qualquer cérebro mais eficiente?',
      'Pense em como explicar isso às duas crianças sem transformar diferença em hierarquia.',
    ],
    questoes: Q['c4-a3'],
    reflexao: 'Como você fala, em casa, sobre esforço e facilidade? Alguma criança pode estar ouvindo que vale menos por precisar se esforçar mais (ou que não precisa se esforçar)?',
  },

  // ───────────── Bloco 4 (pp. 59–60)
  {
    id: 'c4-u18', capitulo: C, bloco: 'c4-b4', tipo: 'conteudo', minutos: 4, paginas: '59',
    titulo: 'Curiosidade e o matagal das trilhas',
    trecho: { de: 'c4-p28', ate: 'c4-p30' },
    texto: [
      'Para a criança tudo é novidade, e na superdotada essa curiosidade é **ainda mais intensa**. Desde o nascimento o cérebro recebe uma enxurrada de estímulos e atua como **intérprete ativo** do ambiente.',
      'A imagem do livro: o cérebro infantil é um **matagal denso**, cheio de possibilidades de trilhas. As trilhas **mais usadas ficam marcadas**; as pouco usadas se apagam.',
      'Por receber tantos estímulos, o cérebro infantil tem **maior maleabilidade**. No adulto (em média por volta dos **25 anos**), a maleabilidade é mais baixa.',
    ],
    questoes: Q['c4-u18'],
  },
  {
    id: 'c4-u19', capitulo: C, bloco: 'c4-b4', tipo: 'conteudo', minutos: 4, paginas: '59',
    titulo: 'Adultos aprendem; crianças absorvem',
    trecho: { de: 'c4-p31', ate: 'c4-p32' },
    texto: [
      'Adultos **continuam aprendendo**, mas precisam de mais **foco, concentração, motivação e energia ativa**. Crianças recebem estímulos com **mais passividade**, porque tudo é descoberta.',
      'Por isso a **primeira infância** é um **período crítico** para habilidades cognitivas, emocionais, linguísticas e sociais.',
      'Mecanismo: a neuroplasticidade envolve mudanças nas **sinapses**. Com estímulo repetido, os neurônios aumentam os **receptores sinápticos** e a transmissão fica mais fácil. Segundo os autores, o cérebro superdotado faz isso **com menos custo**.',
    ],
    questoes: Q['c4-u19'],
  },
  {
    id: 'c4-u20', capitulo: C, bloco: 'c4-b4', tipo: 'conteudo', minutos: 4, paginas: '59–60',
    titulo: 'O carro esportivo',
    trecho: { de: 'c4-p33', ate: 'c4-p35' },
    texto: [
      'Na infância, os períodos críticos pedem **estímulos saudáveis** e **ambientes seguros e cheios de possibilidades**.',
      'Na superdotação, a neuroplasticidade é **"turbinada"**: o cérebro conecta rápido e logo precisa de **novos estímulos**, inclusive nos hiperfocos. Daí o **tédio fácil**. Os autores a chamam de **faca de dois gumes**.',
      'A metáfora: um **carro esportivo** rende muito numa **autoestrada** (ambiente estimulante e adaptado). Numa **estrada de cascalho**, vai com a mesma força e **se danifica**. O cérebro adolescente em ambientes "hostis" fica, segundo os autores, para outro momento.',
      'Síntese: a neuroplasticidade é a capacidade de **mudar com a experiência**, e isso pede **ambientes favoráveis** para cérebros superdotados e mais "sensíveis".',
    ],
    questoes: Q['c4-u20'],
  },
  {
    id: 'c4-u21', capitulo: C, bloco: 'c4-b4', tipo: 'conteudo', minutos: 4, paginas: '60',
    titulo: 'Considerações finais: integrar',
    trecho: { de: 'c4-p36', ate: 'c4-p38' },
    texto: [
      'A superdotação **não se restringe a um QI elevado**: é um fenômeno complexo, que envolve processos neuropsicológicos, estruturas cerebrais e a **interação com o ambiente**.',
      'A inteligência elevada se associa a **desempenho em testes** e também a **diferenças estruturais e funcionais** no cérebro, vistas pela neuroimagem.',
      'Funções executivas, criatividade, memória e atenção, **avaliadas de forma integrada**, dão um retrato mais completo de **potencialidades e vulnerabilidades**. E a neuroplasticidade reforça o peso dos **estímulos** e das **intervenções adequadas**.',
    ],
    questoes: Q['c4-u21'],
  },
  {
    id: 'c4-u22', capitulo: C, bloco: 'c4-b4', tipo: 'conteudo', minutos: 3, paginas: '60',
    titulo: 'Assincronia e apoio',
    trecho: { de: 'c4-p39', ate: 'c4-p40' },
    texto: [
      'Mesmo com grande potencial, superdotados podem ter **assincronias** no desenvolvimento (áreas que avançam em ritmos diferentes). Por isso precisam de **suporte emocional, educacional e social** para florescer.',
      'Ambientes **favoráveis, desafiadores e acolhedores** permitem que esses cérebros "turbinados" atinjam seu potencial **sem prejuízo à saúde mental** e ao bem-estar.',
      'A conclusão pede um olhar que junte o **neuropsicológico, o emocional e a personalidade**.',
    ],
    questoes: Q['c4-u22'],
  },
  {
    id: 'c4-a4', capitulo: C, bloco: 'c4-b4', tipo: 'aplicacao', minutos: 6, paginas: '59–60',
    titulo: 'Aplicação: autoestrada ou cascalho?',
    texto: [
      'Situação: uma criança muito rápida termina o dever em minutos e passa o resto da tarde entediada, irritada e implicando com os irmãos. Os pais respondem com mais deveres repetitivos "para ocupar".',
      'Use o bloco: o que a metáfora do **carro esportivo** diz sobre esse ambiente? Que tipo de estímulo o livro sugere: mais do mesmo ou **novidade, desafio e segurança**?',
      'Lembre também a **assincronia**: o que pode faltar além do desafio intelectual?',
    ],
    questoes: Q['c4-a4'],
    reflexao: 'Pense na rotina de uma criança da família: onde ela anda de "autoestrada" e onde anda no "cascalho"? Que pequena mudança caberia nesta semana?',
  },
];
