// Capítulo 5 — Alterações sensoriais nas altas habilidades e superdotação (Thais Caroline Pereira), pp. 62–73.
// Paráfrase fiel ao livro. A autora é a criadora do Método Poli e escreve em primeira pessoa.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap05';

const C = 5;

export const blocosCap05: Bloco[] = [
  { id: 'c5-b1', capitulo: C, titulo: 'Processamento e integração sensorial' },
  { id: 'c5-b2', capitulo: C, titulo: 'Modulação e discriminação' },
  { id: 'c5-b3', capitulo: C, titulo: 'Superdotação, interocepção e hipervigilância' },
  { id: 'c5-b4', capitulo: C, titulo: 'O Método Poli' },
  { id: 'c5-b5', capitulo: C, titulo: 'Ideação, funções executivas e vida social' },
];

const AVISO =
  'Antes de começar, um alerta de leitura: a autora deste capítulo é terapeuta ocupacional e criadora do Método Poli, que ela apresenta em primeira pessoa como resposta às necessidades sensoriais de pessoas com AHSD. As descrições do método e de seus resultados são a posição da autora, apoiada na prática clínica dela; o capítulo não traz estudos independentes que o comparem com outras abordagens.';

export const unidadesCap05: Unidade[] = [
  // ───────────── Bloco 1 (pp. 62–64)
  {
    id: 'c5-u01', capitulo: C, bloco: 'c5-b1', tipo: 'conteudo', minutos: 4, paginas: '62',
    titulo: 'O que é processamento sensorial',
    trecho: { de: 'c5-p01', ate: 'c5-p05' },
    texto: [
      AVISO,
      '**Processamento sensorial** é o jeito como o cérebro **interpreta** as informações que chegam de fora e de dentro do corpo. Exemplos do livro: a imagem que os olhos captam, o som, o toque, o cheiro, o gosto, a **vontade de fazer xixi** (interocepção), a posição do corpo no espaço (sistema vestibular), a força para segurar o lápis (músculos, tendões, articulações).',
      'Ponto central: não se fala do **órgão** (olho, ouvido), mas de **como o cérebro interpreta** o estímulo.',
      'A teoria de integração sensorial acrescenta **três sistemas** aos cinco sentidos clássicos (veja a Tabela 1 no texto original).',
      'Quando o cérebro tem dificuldade para interpretar o que recebe, ocorre a **disfunção do processamento sensorial**.',
    ],
    questoes: Q['c5-u01'],
  },
  {
    id: 'c5-u02', capitulo: C, bloco: 'c5-b1', tipo: 'conteudo', minutos: 4, paginas: '63',
    titulo: 'Os três sentidos "a mais"',
    trecho: { de: 'c5-p06', ate: 'c5-p06' },
    texto: [
      'A Tabela 1 apresenta os três sistemas sensoriais além dos cinco sentidos:',
      '- **Propriocepção**: músculos, tendões e articulações. É o que permite saber que a mão está no fundo da bolsa sem olhar.',
      '- **Vestibular**: no ouvido interno. A autora o compara a um "potinho com água" que balança quando mexemos a cabeça e gera tontura, náusea ou enjoo. Integra os dois lados do cérebro (**integração bilateral**), necessária para pedalar, abotoar ou cortar a carne com garfo e faca.',
      '- **Interocepção**: as **vísceras**. Sinaliza sentimentos, emoções e necessidades internas (fome, sede, dor, vontade de urinar, temperatura, sobrecarga sensorial) e se liga ao **equilíbrio** orgânico, emocional e sensorial.',
      'Repare que, para a autora, a interocepção abrange tanto **emoções afetivas** (frustração, tédio, vergonha, medo) quanto **emoções homeostáticas** (fome, sede, dor, cansaço físico).',
    ],
    questoes: Q['c5-u02'],
  },
  {
    id: 'c5-u03', capitulo: C, bloco: 'c5-b1', tipo: 'conteudo', minutos: 4, paginas: '63–64',
    titulo: 'Como o tema ganhou visibilidade',
    trecho: { de: 'c5-p07', ate: 'c5-p09' },
    texto: [
      'As alterações sensoriais ganharam visibilidade em **2013**, com o **DSM-5**. Antes dele, houve um movimento para criar o diagnóstico de **"transtorno do processamento sensorial"**, mas **não houve consenso** e isso não entrou no manual.',
      'O que entrou foi a alteração sensorial como **critério diagnóstico do autismo**. A partir daí, médicos e educadores passaram a olhar mais para o tema.',
      'A autora relata que isso ajudou a combater a ideia de "**frescura**" diante de desconfortos sensoriais sérios, como **vomitar sempre que viaja** ou **recusar alimentos** por textura, cheiro, cor, consistência ou temperatura.',
    ],
    questoes: Q['c5-u03'],
  },
  {
    id: 'c5-u04', capitulo: C, bloco: 'c5-b1', tipo: 'conteudo', minutos: 3, paginas: '64',
    titulo: 'Ayres e a terapia de integração sensorial',
    trecho: { de: 'c5-p10', ate: 'c5-p10' },
    texto: [
      'A terapia de integração sensorial vem de **Anna Jean Ayres**, psicóloga escolar e terapeuta ocupacional. O nome **Integração Sensorial de Ayres** chegou a ser registrado para preservar seus preceitos.',
      'Ayres se motivou por crianças com **dificuldade de aprendizagem e exames clínicos normais**. No fim dos anos **1960**, criou a teoria e a terapia, sustentando que comportamento, desenvolvimento e aprendizagem **dependem de como o cérebro interpreta** os estímulos sensoriais.',
    ],
    questoes: Q['c5-u04'],
  },
  {
    id: 'c5-a1', capitulo: C, bloco: 'c5-b1', tipo: 'aplicacao', minutos: 5, paginas: '62–64',
    titulo: 'Aplicação: "é frescura"',
    texto: [
      'Situação: uma criança se recusa a vestir certas roupas por causa da etiqueta, tapa os ouvidos no aniversário barulhento e só come alimentos de certas texturas. Um parente diz que é frescura e que "na marra ela acostuma".',
      'Use o bloco: o que a autora diz sobre como o cérebro **interpreta** o estímulo, independentemente do órgão? E sobre a ideia de "frescura"?',
      'Quais dos oito sistemas parecem envolvidos na cena?',
    ],
    questoes: Q['c5-a1'],
    reflexao: 'Há algum desconforto sensorial de alguém da sua casa que vocês costumam tratar como manha? Como seria tratá-lo como informação?',
  },

  // ───────────── Bloco 2 (pp. 64–65)
  {
    id: 'c5-u05', capitulo: C, bloco: 'c5-b2', tipo: 'conteudo', minutos: 3, paginas: '64',
    titulo: 'Sherrington, Ayres e a definição',
    trecho: { de: 'c5-p11', ate: 'c5-p13' },
    texto: [
      'O termo "integração sensorial" apareceu com o neurofisiologista **Charles Sherrington** (1902). Foi **Ayres** quem ligou neurofisiologia e neurobiologia ao **comportamento**.',
      'Para Ayres, a integração sensorial é **multidimensional**: o sistema nervoso organiza e interpreta a informação recebida para produzir **respostas adaptativas**. A teoria se apoia na **plasticidade**, na integridade do sistema nervoso e no desenvolvimento **sequencial** desses processos.',
      'Definição de processamento sensorial citada: processo complexo pelo qual o cérebro **detecta e recebe** estímulos do ambiente e **produz respostas**, com padrões próprios que influenciam como percebemos e reagimos.',
    ],
    questoes: Q['c5-u05'],
  },
  {
    id: 'c5-u06', capitulo: C, bloco: 'c5-b2', tipo: 'conteudo', minutos: 4, paginas: '64–65',
    titulo: 'Modulação: hiper e hipo',
    trecho: { de: 'c5-p14', ate: 'c5-p18' },
    texto: [
      'A teoria distingue duas famílias de alteração. A primeira é a de **modulação**: a capacidade de perceber e interpretar o estímulo para dar uma **resposta proporcional**.',
      'Na alteração de modulação, a percepção da **duração, intensidade e frequência** do estímulo fica alterada. Cada sistema sensorial pode mostrar:',
      '- **hiper-reatividade**: percepção **elevada** do estímulo;',
      '- **hiporreatividade**: percepção **reduzida** do estímulo.',
      'A Figura 1 (no texto original) mostra esse esquema, adaptado de Bundy e Lane.',
      'Uma mesma pessoa pode ser hiper-reativa num sistema e hiporreativa em outro: a classificação é por sistema.',
    ],
    questoes: Q['c5-u06'],
  },
  {
    id: 'c5-u07', capitulo: C, bloco: 'c5-b2', tipo: 'conteudo', minutos: 3, paginas: '65',
    titulo: 'Discriminação sensorial',
    trecho: { de: 'c5-p19', ate: 'c5-p20' },
    texto: [
      'A segunda família é a de **discriminação**: dificuldade para interpretar as características **temporais e espaciais** dos estímulos e perceber **semelhanças e diferenças** entre eles.',
      'Na Figura 1, os indicadores de **modulação** ficam à **esquerda** e os de **discriminação** à **direita**, cada lado ligado aos comportamentos que afetam o **engajamento nas ocupações** do dia a dia.',
      'Resumo: modulação é "**quanto**" o estímulo pesa; discriminação é "**o quê**" e "**onde**" ele é.',
    ],
    questoes: Q['c5-u07'],
  },
  {
    id: 'c5-a2', capitulo: C, bloco: 'c5-b2', tipo: 'aplicacao', minutos: 5, paginas: '64–65',
    titulo: 'Aplicação: hiper ou hipo?',
    texto: [
      'Situação: uma criança não suporta barulho de liquidificador, mas mal percebe quando se machuca e vive com roxos que não sabe de onde vieram. Ela também esbarra nas coisas e tem dificuldade para calibrar a força ao escrever.',
      'Use o bloco: onde aparece **hiper-reatividade** e onde aparece **hiporreatividade**? Algum comportamento lembra mais **discriminação** (o quê, onde, quanto de força) do que modulação?',
      'Lembre: esta é uma leitura para observar melhor, não um diagnóstico.',
    ],
    questoes: Q['c5-a2'],
    reflexao: 'Escolha uma pessoa da família e pense nos oito sistemas: em qual deles ela parece mais sensível e em qual parece menos?',
  },

  // ───────────── Bloco 3 (pp. 65–68)
  {
    id: 'c5-u08', capitulo: C, bloco: 'c5-b3', tipo: 'conteudo', minutos: 3, paginas: '65–66',
    titulo: 'Crianças superdotadas são mais sensíveis',
    trecho: { de: 'c5-p21', ate: 'c5-p22' },
    texto: [
      'O ponto de partida é um estudo de **2009**: crianças superdotadas se mostraram **mais sensíveis às experiências sensoriais**.',
      'Os pesquisadores levantaram uma hipótese de **duas faces**: essa sensibilidade **ajuda na resolução de problemas** e pode **contribuir para os desafios na interação social**.',
      'Eles convidaram os terapeutas ocupacionais a incluir esse público em seus serviços, também no contexto **escolar**.',
    ],
    questoes: Q['c5-u08'],
  },
  {
    id: 'c5-u09', capitulo: C, bloco: 'c5-b3', tipo: 'conteudo', minutos: 5, paginas: '66',
    titulo: 'A interocepção entra em cena',
    trecho: { de: 'c5-p23', ate: 'c5-p27' },
    texto: [
      'Em **2015**, o neuroanatomista **Craig** descreveu o caminho dos sinais **interoceptivos** até o **córtex insular** (a ínsula), ligando esse trajeto ao sistema tátil e proprioceptivo. A terapia de integração sensorial passou a ter o desafio de incluir esse sistema.',
      'A autora conta sua trajetória: já atendia **adultos** (fora do público usual da terapia) e começou a receber **adultos jovens** com sofrimento intenso (o livro menciona ideação suicida) e dificuldade para **interpretar sentimentos, emoções e necessidades viscerais**.',
      'Depois de **6 anos** de pesquisa clínica, em **2024** ela lançou o **Método Poli**: a integração sensorial aplicada à **interocepção**, trabalhando os **oito sistemas** de forma integrada.',
      'Segundo a autora, isso permite atender **todas as demandas de base sensorial** de pessoas com AHSD (modulação, discriminação, práxis, funções executivas, habilidades sociais e saúde mental). Lembre o alerta do início: é a avaliação dela sobre o próprio método.',
    ],
    questoes: Q['c5-u09'],
  },
  {
    id: 'c5-u10', capitulo: C, bloco: 'c5-b3', tipo: 'conteudo', minutos: 4, paginas: '66–67',
    titulo: 'A ínsula e a hipervigilância',
    trecho: { de: 'c5-p28', ate: 'c5-p29' },
    texto: [
      'A **interocepção** é descrita como a **"lupa"** do processamento sensorial. A **ínsula**, seu centro, é a primeira a receber os estímulos do corpo, faz parte do modo **"luta ou fuga"** e **rastreia o perigo**.',
      'Na AHSD, segundo a autora, há sensibilidade elevada **sensorial, emocional e orgânica** (com destaque para o **intestino**). Por isso ela afirma que o sistema **mais acometido** nesse público é o **interoceptivo**.',
      'Essa sensibilidade leva à **hipervigilância**: o primeiro sistema a "subir o volume" é o **tátil**, porque faz a ponte entre o mundo externo e o interno e é o primeiro a identificar o perigo depois da ínsula.',
    ],
    questoes: Q['c5-u10'],
  },
  {
    id: 'c5-u11', capitulo: C, bloco: 'c5-b3', tipo: 'conteudo', minutos: 5, paginas: '67–68',
    titulo: 'A cadeia de alerta',
    trecho: { de: 'c5-p30', ate: 'c5-p37' },
    texto: [
      'A Figura 2 (no texto original) agrupa os oito sentidos: os **cinco básicos**, os de **posição e movimento** (vestibular e propriocepção) e o **sentido corporal** (interocepção).',
      'A partir da prática dela, a autora descreve uma **sequência**:',
      '- a **interocepção** recebe o estímulo e avalia se há perigo;',
      '- se há, avisa os **sentidos básicos** (tato, olfato, paladar, audição, visão), que ficam **hiper-reativos**;',
      '- avisa também o **vestibular**, que avalia se dá para **fugir** ou se é melhor **"desligar o corpo"** (baixar metabolismo, respiração e batimentos, um comportamento primitivo);',
      '- o vestibular orienta a liberação de hormônios para **correr** ou para **desligar**;',
      '- a **propriocepção** executa a ordem.',
    ],
    questoes: Q['c5-u11'],
  },
  {
    id: 'c5-u12', capitulo: C, bloco: 'c5-b3', tipo: 'conteudo', minutos: 3, paginas: '68',
    titulo: 'Hipervigilância e pessimismo',
    trecho: { de: 'c5-p38', ate: 'c5-p38' },
    texto: [
      'Consequência da hipervigilância: a pessoa vive **esperando o perigo**, e por isso são comuns a **negatividade** e o **pessimismo**.',
      'A explicação sensorial da autora: o primeiro sistema a reagir é o **tátil**, e a **pele é o maior órgão do corpo**. A chance de encontrar um estímulo desagradável é alta, o que reforça a expectativa do pior.',
      'Vale guardar a ideia de que um "pessimismo" pode ter **base sensorial**, e não só de temperamento.',
    ],
    questoes: Q['c5-u12'],
  },
  {
    id: 'c5-a3', capitulo: C, bloco: 'c5-b3', tipo: 'aplicacao', minutos: 6, paginas: '65–68',
    titulo: 'Aplicação: sempre esperando o pior',
    texto: [
      'Situação: uma criança muito sensível vive de "e se der errado?", reclama de dor de barriga antes de eventos novos e se assusta com toques inesperados, mesmo de pessoas queridas.',
      'Use o bloco: como a autora liga **interocepção**, **hipervigilância** e **pessimismo**? Onde entram o **intestino** e o **tato** nessa explicação?',
      'Pense em atitudes que **sinalizem segurança** antes de pedir que a criança "pense positivo". Sintomas físicos frequentes merecem também avaliação médica.',
    ],
    questoes: Q['c5-a3'],
    reflexao: 'Quando alguém da família reage com medo ou pessimismo, a primeira resposta da casa costuma ser argumentar ou acalmar? O que o bloco sugere?',
  },

  // ───────────── Bloco 4 (pp. 68–71)
  {
    id: 'c5-u13', capitulo: C, bloco: 'c5-b4', tipo: 'conteudo', minutos: 4, paginas: '68–69',
    titulo: 'O efeito colateral da fama do autismo',
    trecho: { de: 'c5-p39', ate: 'c5-p41' },
    texto: [
      'Como as alterações sensoriais viraram **critério do autismo**, ficou a impressão de que são **exclusivas do TEA**. A autora aponta as consequências para quem tem AHSD sem TEA ou TDAH:',
      '- **diagnósticos equivocados** e **subidentificação** de AHSD;',
      '- escolas despreparadas para **ampliar o currículo**;',
      '- dificuldade de acesso a **terapias adequadas** e problemas com **reembolso de plano de saúde**, porque AHSD **não é diagnóstico**.',
      'Outro problema: muitas clínicas surgiram para atender a demanda do autismo, algumas sem qualificação, e há poucas que atendem AHSD ou **adultos**. Segundo ela, mesmo quando encontram atendimento, falta saber **tratar a interocepção**.',
    ],
    questoes: Q['c5-u13'],
  },
  {
    id: 'c5-u14', capitulo: C, bloco: 'c5-b4', tipo: 'conteudo', minutos: 4, paginas: '69',
    titulo: 'Homeostase ampliada',
    trecho: { de: 'c5-p42', ate: 'c5-p44' },
    texto: [
      'O nome **Poli** vem do sobrenome da família materna da autora e lembra a **Teoria Polivagal**, que ela diz não conhecer quando chegou a um raciocínio parecido. Ela também conta que **está no grupo** das pessoas com AHSD.',
      'Conceito-chave: **homeostase**, o equilíbrio interno que o corpo busca o tempo todo. Exemplos dela: **balançar as pernas** numa reunião longa para manter a atenção; **comer** quando há fome. Quem avisa dessas necessidades é a **interocepção**.',
      'O método fala em **homeostase ampliada**: considerar juntas as necessidades **orgânicas, sensoriais e viscerais** e como uma influencia a outra (Figura 3, no texto original).',
    ],
    questoes: Q['c5-u14'],
  },
  {
    id: 'c5-u15', capitulo: C, bloco: 'c5-b4', tipo: 'conteudo', minutos: 4, paginas: '69–70',
    titulo: 'Rigidez cognitiva: de dentro para fora',
    trecho: { de: 'c5-p45', ate: 'c5-p49' },
    texto: [
      'Com tanta sensibilidade, a hipervigilância traz **rigidez cognitiva**, que a autora vê como **defesa**: preservar-se de estímulos desconfortáveis e garantir o próprio desempenho. O preço são prejuízos orgânicos, sensoriais e emocionais.',
      'Crítica dela: costuma-se trabalhar a rigidez **"de fora para dentro"** (mudar móveis, louças) achando que isso basta.',
      'A proposta do método é agir **"de dentro para fora"**, por exemplo pela ação do **cerebelo**: ao nos movermos, ele mapeia o ambiente e orienta a propriocepção (como ao **arremessar uma bola** na cesta). Esse mapeamento contínuo promove **flexibilidade cognitiva**.',
      'E flexibilidade cognitiva ajuda no que sempre foi difícil: **baixar a hipervigilância**.',
    ],
    questoes: Q['c5-u15'],
  },
  {
    id: 'c5-u16', capitulo: C, bloco: 'c5-b4', tipo: 'conteudo', minutos: 4, paginas: '70–71',
    titulo: 'Ensinar ao cérebro que está seguro',
    trecho: { de: 'c5-p50', ate: 'c5-p50' },
    texto: [
      'O desafio é ajudar o cérebro a **entender que está seguro** e pode baixar o medo, a vigília e o volume dos sistemas de alerta.',
      'O que a autora indica:',
      '- **escuta qualificada**, com acolhimento e **sem julgamento**, que cria vínculo e acalma o sistema nervoso;',
      '- recursos **táteis** ligados a vínculo e apego: **"borda corporal"** com **cobertor pesado (ponderado)**, **cantinhos** e **abraços com consentimento prévio**.',
      'Este é o trecho do capítulo mais diretamente aplicável em casa.',
    ],
    questoes: Q['c5-u16'],
  },
  {
    id: 'c5-a4', capitulo: C, bloco: 'c5-b4', tipo: 'aplicacao', minutos: 6, paginas: '69–71',
    titulo: 'Aplicação: um canto seguro',
    texto: [
      'Situação: depois da escola, uma criança chega irritada, explosiva e "do contra". Os pais tentam conversar na hora, cobram as tarefas e a situação escala.',
      'Use o bloco: o que a autora diz sobre **segurança** antes de flexibilidade? Quais recursos **táteis** e de **escuta** ela indica?',
      'Pense em como montar, com a criança, um **cantinho** de descompressão, respeitando o **consentimento** para toques e abraços.',
    ],
    questoes: Q['c5-a4'],
    reflexao: 'Qual recurso do bloco (escuta sem julgamento, cobertor, cantinho, abraço consentido) caberia já na sua rotina? Em que horário?',
  },

  // ───────────── Bloco 5 (pp. 71–73)
  {
    id: 'c5-u17', capitulo: C, bloco: 'c5-b5', tipo: 'conteudo', minutos: 4, paginas: '71',
    titulo: 'Ideação nasce do corpo',
    trecho: { de: 'c5-p51', ate: 'c5-p53' },
    texto: [
      'Tese da autora: a **interocepção** viabiliza a **ideação** (ter a ideia do que fazer) e é base das **funções executivas** e das **habilidades sociais**.',
      'O exemplo: o **bebê com fome** percebe a necessidade visceral e **chora para chamar a mãe**. Há aí ideação, iniciativa e resolução de um problema.',
      'Da ideação derivam duas linhas:',
      '- **práxis**: planejamento motor e execução;',
      '- **funções executivas nucleares**: atenção focada, memória operacional e flexibilidade cognitiva.',
    ],
    questoes: Q['c5-u17'],
  },
  {
    id: 'c5-u18', capitulo: C, bloco: 'c5-b5', tipo: 'conteudo', minutos: 4, paginas: '71',
    titulo: 'Disfunção executiva e vida social',
    trecho: { de: 'c5-p54', ate: 'c5-p55' },
    texto: [
      'Segundo a autora, na AHSD há **disfunção executiva** influenciada pela sensibilidade: atenção focada e compartilhada, memória operacional, controle inibitório e resolução de problemas ficam prejudicados.',
      'Somada à **necessidade de desafio constante**, isso leva a pessoa a resolver coisas simples pelos **caminhos mais complicados**.',
      'Na vida social: dificuldade de achar quem compartilhe os mesmos interesses; os assuntos precisam **agregar conhecimento**; daí o interesse por **pessoas mais velhas**.',
      'Pode haver **alexitimia** (dificuldade de identificar e expressar o que sente). A autora fala em **ferramentas sensoriais** que dariam base a **empatia, vínculo e sintonia**.',
    ],
    questoes: Q['c5-u18'],
  },
  {
    id: 'c5-u19', capitulo: C, bloco: 'c5-b5', tipo: 'conteudo', minutos: 4, paginas: '71–72',
    titulo: 'Si, ambiente, o outro',
    trecho: { de: 'c5-p56', ate: 'c5-p63' },
    texto: [
      'A evolução interoceptiva no método tem **três etapas** (Figura 4, no texto original):',
      '- **atenção sobre si**: perceber as necessidades viscerais, atenção focada, memória operacional, início da flexibilidade;',
      '- **atenção sobre o ambiente**: início da atenção compartilhada, mais flexibilidade e controle inibitório;',
      '- **atenção sobre o outro**: aprimora tudo isso e acrescenta **tomada de perspectiva** e raciocínio lógico-analítico.',
      'A autora define **tomada de perspectiva** (em nota) como o **peso** que damos ao que acontece dentro e fora de nós: quanto mais rígido, mais peso, mais pensamentos intrusivos.',
      'Ela liga a AHSD a quadros de **ansiedade e depressão**, favorecidos pela sensibilidade e pela sensação de ser "**peixe fora d’água**". Ela defende priorizar o método antes das outras terapias. Essa é a recomendação dela.',
    ],
    questoes: Q['c5-u19'],
  },
  {
    id: 'c5-u20', capitulo: C, bloco: 'c5-b5', tipo: 'conteudo', minutos: 3, paginas: '73',
    titulo: 'Considerações finais',
    trecho: { de: 'c5-p64', ate: 'c5-p68' },
    texto: [
      'A autora vê uma sequência histórica: o DSM puxou a atenção para o **TDAH** (anos 1990), depois para o **autismo** (2013), e, na opinião dela, logo será a vez da **AHSD**. As três condições têm em comum dificuldades **sem marca física**.',
      'Como a AHSD **não é diagnóstico** em nenhum manual, ela prevê um caminho: primeiro o reconhecimento médico, depois a atualização das escolas, até que a pessoa com AHSD tenha **visibilidade, acesso a terapias e apoio**.',
      'Fecho: até lá, ela apresenta o **Método Poli**, aplicado por terapeutas ocupacionais certificados, como "o principal tratamento". É uma afirmação da criadora do método, não um consenso.',
    ],
    questoes: Q['c5-u20'],
  },
  {
    id: 'c5-a5', capitulo: C, bloco: 'c5-b5', tipo: 'aplicacao', minutos: 6, paginas: '71–73',
    titulo: 'Aplicação: o que você sente agora?',
    texto: [
      'Situação: um adolescente brilhante sabe explicar teorias complexas, mas, quando está mal, só diz "sei lá" e se fecha. Prefere conversar com adultos e acha os colegas "rasos".',
      'Use o bloco: como a autora relaciona **interocepção**, **alexitimia** e vida social? As três etapas (si, ambiente, outro) sugerem por onde começar?',
      'Ao pensar em ajuda profissional, lembre a ressalva do capítulo: o método é a proposta da autora; vale avaliar opções com quem conhece o adolescente.',
    ],
    questoes: Q['c5-a5'],
    reflexao: 'Na sua casa, as conversas sobre sentimentos começam pelo corpo ("onde você sente isso?") ou direto pelas palavras? O que mudaria começar pelo corpo?',
  },
];
