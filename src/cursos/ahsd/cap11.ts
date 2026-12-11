// Capítulo 11 — Nenhum gênio é funcional: estética e colapso no sujeito superdotado (Octávio Augusto Ferreira Soares), pp. 125–134.
// Ensaio pessoal, em primeira pessoa. Paráfrase fiel ao livro.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap11';

const C = 11;

export const blocosCap11: Bloco[] = [
  { id: 'c11-b1', capitulo: C, titulo: 'Linguagem, escuta e caricatura' },
  { id: 'c11-b2', capitulo: C, titulo: 'Uma infância fora do compasso' },
  { id: 'c11-b3', capitulo: C, titulo: 'Criar para não sucumbir' },
  { id: 'c11-b4', capitulo: C, titulo: 'Artistas do descompasso' },
  { id: 'c11-b5', capitulo: C, titulo: 'Hipersensibilidade, dor e escuta' },
];

export const unidadesCap11: Unidade[] = [
  // ───────────── Bloco 1 (pp. 125–126)
  {
    id: 'c11-u01', capitulo: C, bloco: 'c11-b1', tipo: 'conteudo', minutos: 4, paginas: '125',
    titulo: 'Um ensaio em primeira pessoa',
    trecho: { de: 'c11-p01', ate: 'c11-p01' },
    texto: [
      'Este capítulo é diferente dos outros: é um **ensaio pessoal**. O autor, identificado como superdotado, escreve **a partir da própria experiência**, com linguagem literária. O valor do texto está no **testemunho de dentro**, e não em dados de pesquisa.',
      'O ponto de partida: desde cedo, a **linguagem** foi o único lugar capaz de **conter o excesso** que ele sentia. Não como desmedida, mas como forma de dar **estrutura e sentido compartilhável** à intensidade.',
      'O mundo exigia **contenção e adequação**; a palavra **acolhia o que transbordava**. Ele "aprendeu a respirar escrevendo".',
      'O diagnóstico de superdotação **não foi ruptura**, mas **confirmação**: deu nome e contorno ao que ele sentia como estranheza e deslocamento. Foi reconhecimento, não revelação.',
    ],
    questoes: Q['c11-u01'],
  },
  {
    id: 'c11-u02', capitulo: C, bloco: 'c11-b1', tipo: 'conteudo', minutos: 4, paginas: '125–126',
    titulo: 'Arrogância ou falta de escuta?',
    trecho: { de: 'c11-p02', ate: 'c11-p03' },
    texto: [
      'A tese social do autor: o sofrimento da pessoa superdotada **não vem de presunção**, mas da **ausência de escuta**.',
      'A suposição de que a inteligência isola **por arrogância** esconde uma violência sutil. O exílio começa quando a voz que se expande e busca **não encontra espelho**.',
      'O olhar social **projeta caricaturas**: reduz a complexidade à **performance** e a sensibilidade à **produtividade**. O curioso vira **"sabichão"**, o precoce vira **"gênio"**, e os rótulos **silenciam**.',
      'Ele descreve uma **solidão de "disritmia"**: o pensamento já está na terceira hipótese quando o outro formula a primeira dúvida. Nessas brechas, o **silêncio não é arrogância**, é **estratégia de sobrevivência**.',
    ],
    questoes: Q['c11-u02'],
  },
  {
    id: 'c11-u03', capitulo: C, bloco: 'c11-b1', tipo: 'conteudo', minutos: 3, paginas: '126',
    titulo: 'Pertencer exige tempo comum',
    trecho: { de: 'c11-p04', ate: 'c11-p04' },
    texto: [
      'A inteligência rara **não garante pertencimento**; muitas vezes o **adia**.',
      'Pertencer exige **tempo comum** e **sintonia de ritmos**, e a mente veloz desfaz esse tempo.',
      'A tarefa do sujeito: construir espaços onde a diferença respire **sem culpa** e aprender a existir **no próprio compasso**, sem esperar reconhecimento imediato. É longa, mas possível. Onde antes havia ruído, pode surgir "uma música, outra, mas ainda humana".',
    ],
    questoes: Q['c11-u03'],
  },
  {
    id: 'c11-a0', capitulo: C, bloco: 'c11-b1', tipo: 'aplicacao', minutos: 5, paginas: '125–126',
    titulo: 'Aplicação: o silêncio à mesa',
    texto: [
      'Situação: num almoço de família, uma criança tenta contar uma ideia complicada, é interrompida duas vezes ("lá vem o professor") e passa o resto do almoço calada. Depois, alguém comenta que ela "se acha".',
      'Use o bloco: como o autor lê o **silêncio**, como arrogância ou como **estratégia de sobrevivência**? Onde aparece a **ausência de escuta** e a **caricatura**?',
      'Pense num gesto simples que dê à criança um "espelho" na conversa.',
    ],
    questoes: Q['c11-a0'],
    reflexao: 'Quem na sua família costuma ficar calado nos encontros? Já perguntou a essa pessoa o que ela gostaria de contar?',
  },

  // ───────────── Bloco 2 (pp. 126–127)
  {
    id: 'c11-u04', capitulo: C, bloco: 'c11-b2', tipo: 'conteudo', minutos: 5, paginas: '126',
    titulo: 'A cronologia própria e o quadro de Boccioni',
    trecho: { de: 'c11-p05', ate: 'c11-p05' },
    texto: [
      'A infância do superdotado tem **cronologia própria**: o tempo interno desafia o calendário. Há uma **defasagem** entre o que se espera de uma criança e o que ela já é capaz de compreender, sentir ou desejar.',
      'O resultado é um **desalinho constante**: cobra-se ingenuidade de uma mente que já investiga profundezas. Essa distância entre idade biológica e maturidade intelectual gera **feridas**, e a criança aprende a **ocultar partes de si** para caber.',
      'A imagem do autor é o quadro **Materia**, de **Umberto Boccioni** (futurismo): um corpo que se desfaz e se recompõe, atravessado por forças, como se **gritasse em silêncio** por um contorno.',
      'Para ele, é a **infância superdotada**: um organismo **vibrátil** forçado a uma moldura rígida, em que cada gesto é **contenção** e cada silêncio é proteção contra um excesso que ainda não aprendeu a se dizer **sem ser punido**.',
    ],
    questoes: Q['c11-u04'],
  },
  {
    id: 'c11-u05', capitulo: C, bloco: 'c11-b2', tipo: 'conteudo', minutos: 4, paginas: '127',
    titulo: 'Escrever para respirar; o diagnóstico como dignidade',
    trecho: { de: 'c11-p06', ate: 'c11-p07' },
    texto: [
      'Enquanto os colegas brincavam, o autor se recolhia a um **silêncio produtivo**, escrevendo ensaios imaginários. Não por arrogância, mas por **necessidade vital**: escrever como quem respira e construir um **abrigo** para o que, de outro modo, seria **angústia muda**.',
      'O **diagnóstico** devolveu **dignidade** ao que era vivido como ruído: "não era inadequação, era intensidade".',
      'Ouvir isso de alguém **técnico e respeitoso** foi como **autorizar sua existência sem exigir explicação**. O alívio não veio de passar a pertencer, mas de **parar de se questionar**: "você não está errado, apenas fora do compasso".',
    ],
    questoes: Q['c11-u05'],
  },
  {
    id: 'c11-u06', capitulo: C, bloco: 'c11-b2', tipo: 'conteudo', minutos: 4, paginas: '127',
    titulo: 'À margem e o peso do rótulo',
    trecho: { de: 'c11-p08', ate: 'c11-p09' },
    texto: [
      'Estar à margem **não é ser superior**: é existir num eixo de **alteridade** tão radical que a comparação perde sentido. A lógica da **excelência** não explica a superdotação: não se trata de uma escada de mérito, mas de **ver de outro ângulo**. E é essa diferença de ângulo que **isola**, porque muda o ponto de fuga das relações.',
      'A **escola**, feita para administrar o regular, tende a **sufocar o imprevisto**. O aluno que aprende fora do tempo e pergunta demais é visto como **problema** ou como **exceção incômoda**: **admirado, mas raramente acolhido**.',
      'Mesmo rótulos **positivos** ("inteligente", "brilhante") podem aprisionar: impedem que a pessoa transite por **dúvida, medo e fragilidade**. É como se a inteligência atribuída **proibisse o erro, o choro e o cansaço**.',
      'O autor resume: ser chamado de "gênio" significou **não poder ser simplesmente humano**.',
    ],
    questoes: Q['c11-u06'],
  },
  {
    id: 'c11-a1', capitulo: C, bloco: 'c11-b2', tipo: 'aplicacao', minutos: 6, paginas: '125–127',
    titulo: 'Aplicação: o elogio que pesa',
    texto: [
      'Situação: uma criança é apresentada em todo encontro de família como "o gênio da casa". Ela começa a evitar jogos em que pode perder, esconde provas com nota baixa e diz que está "tudo bem" quando claramente não está.',
      'Use o bloco: o que o autor diz sobre rótulos **positivos** que impedem o **erro, o choro e o cansaço**? Onde aparece a ideia de **caricatura** e de **silêncio como estratégia**?',
      'Pense em frases que deem espaço para a criança ser **simplesmente humana**.',
    ],
    questoes: Q['c11-a1'],
    reflexao: 'Que apelidos ou elogios repetidos circulam na sua família sobre as crianças? Algum deles pode estar dizendo "você não pode falhar"?',
  },

  // ───────────── Bloco 3 (pp. 128–129)
  {
    id: 'c11-u07', capitulo: C, bloco: 'c11-b3', tipo: 'conteudo', minutos: 4, paginas: '128',
    titulo: 'A arte como sistema nervoso paralelo',
    trecho: { de: 'c11-p10', ate: 'c11-p11' },
    texto: [
      'Para o autor, a arte **não foi vocação precoce nem projeto intelectual**: foi a maneira de **não sucumbir** à própria densidade. Havia nele uma vibração e uma lucidez que **não encontravam saída** pelo corpo ou pela fala.',
      'A escrita organiza. Cada frase **reorganiza** e cada ritmo imposto ao pensamento é uma **corda** para sair de si. Sem palavras, o que ruía virava carne; com elas, virava **forma**.',
      'Ele descreve a linguagem como um **sistema nervoso paralelo**, um pulmão para respirar quando o mundo sufocava: a escrita não por desejo de leitores, mas **por ar**.',
    ],
    questoes: Q['c11-u07'],
  },
  {
    id: 'c11-u08', capitulo: C, bloco: 'c11-b3', tipo: 'conteudo', minutos: 4, paginas: '128',
    titulo: 'Clarice e Nietzsche',
    trecho: { de: 'c11-p12', ate: 'c11-p14' },
    texto: [
      'Dois exemplos de escrita "do abismo":',
      '- **Clarice Lispector**: a prosa não busca clareza, busca **o núcleo**. Em *A Paixão segundo G.H.*, a linguagem hesita e se desarticula diante do inumano. Para o autor, a estética dela é **o colapso tornado verbo**.',
      '- **Nietzsche**: também escreve "como quem sangra", mas com uma ferida **solar e incendiária**. *Assim Falava Zaratustra* é rito, não tratado; ao anunciar a "morte de Deus", não convida ao niilismo, mas à **criação de novos valores**.',
      'Não por acaso, ambos foram lidos como **indecifráveis**. O autor, que dedicou muitas horas aos dois, os vê como sujeitos superdotados: o que compartilham é o **custo de ser lúcido num mundo raso**. Ambos inventaram uma linguagem **à altura da própria vertigem**, e é isso que ele chama de **superdotação sensível**: "não um saber acumulado, mas uma consciência que arde".',
    ],
    questoes: Q['c11-u08'],
  },
  {
    id: 'c11-u09', capitulo: C, bloco: 'c11-b3', tipo: 'conteudo', minutos: 4, paginas: '128–129',
    titulo: '"Nenhum gênio é funcional"',
    trecho: { de: 'c11-p15', ate: 'c11-p17' },
    texto: [
      'Para o autor, reduzir a superdotação à **performance mensurável** é um erro **técnico e ético**: nesses sujeitos há **urgência**, não só competência: eles não pensam como método, mas como **erupção**.',
      'No caso dele, criar foi **contenção** e também **justiça**: dar lugar no mundo ao que o destruía por dentro.',
      'A frase do título e seu sentido: **não é romantizar o sofrimento**, mas reconhecer que a **visão aguda raramente nasce da adaptação**. O mundo funcional pede ajustes e encaixes, e a percepção rara costuma ser "**filha da disfunção**".',
      'Daí a ideia central do ensaio: para o superdotado sensível, criar é **necessidade biológica**, um modo de "extrair oxigênio do colapso". A obra não vem de um ego inflado, mas de um **organismo em excesso** que se **regula** criando.',
    ],
    questoes: Q['c11-u09'],
  },
  {
    id: 'c11-u10', capitulo: C, bloco: 'c11-b3', tipo: 'conteudo', minutos: 3, paginas: '129',
    titulo: 'Laudo retroativo',
    trecho: { de: 'c11-p18', ate: 'c11-p18' },
    texto: [
      'Muitos artistas expressaram esse descompasso **sem diagnóstico formal**. O que importa, diz o autor, é o **sintoma**, não o laudo.',
      'A "genialidade dolorosa" vibra na obra e nas margens da linguagem. A arte vira uma espécie de **laudo retroativo**: documento sensível de uma diferença que tentou se dizer.',
      'Atenção: é uma leitura **interpretativa** do autor sobre artistas. Não é uma afirmação de que essas pessoas eram superdotadas.',
    ],
    questoes: Q['c11-u10'],
  },
  {
    id: 'c11-a2', capitulo: C, bloco: 'c11-b3', tipo: 'aplicacao', minutos: 5, paginas: '128–129',
    titulo: 'Aplicação: o caderno que acalma',
    texto: [
      'Situação: uma criança intensa passa horas desenhando, escrevendo ou montando coisas. Quando é interrompida para "fazer algo útil", fica desregulada e agressiva. Os adultos acham o hábito "perda de tempo".',
      'Use o bloco: como o autor descreve a criação, como **luxo** ou como **regulação**? O que acontece quando essa via de "oxigênio" é cortada?',
      'Pense em como proteger esse tempo sem abrir mão da rotina.',
    ],
    questoes: Q['c11-a2'],
    reflexao: 'Que atividade parece "organizar por dentro" alguém da sua casa? Ela tem lugar garantido na semana?',
  },

  // ───────────── Bloco 4 (pp. 129–130)
  {
    id: 'c11-u11', capitulo: C, bloco: 'c11-b4', tipo: 'conteudo', minutos: 4, paginas: '129',
    titulo: 'Hilda Hilst e Lima Barreto',
    trecho: { de: 'c11-p19', ate: 'c11-p21' },
    texto: [
      'O autor escolhe artistas que, **na leitura dele**, encarnam formas distintas de superdotação e sofrimento.',
      '- **Hilda Hilst**: poesia ora obscena, ora mística, "escrita com uma faca na garganta". Ela não buscava beleza, mas **revelação**, e exige do leitor um pacto de vertigem.',
      '- **Lima Barreto**: escreveu como quem denuncia o próprio **apagamento**. Seus *Diários* são a autópsia de um homem ferido por **pensar demais** num **corpo negro** numa **sociedade racista**. Em *Triste Fim de Policarpo Quaresma*, um humor amargo antecipa a derrocada. Ele deixou a radiografia de um intelecto **silenciado**.',
    ],
    questoes: Q['c11-u11'],
  },
  {
    id: 'c11-u12', capitulo: C, bloco: 'c11-b4', tipo: 'conteudo', minutos: 4, paginas: '130',
    titulo: 'Kusama, Foster Wallace e a estética como ética',
    trecho: { de: 'c11-p22', ate: 'c11-p24' },
    texto: [
      '- **Yayoi Kusama** "pintou para não enlouquecer", literalmente: as repetições e os pontos infinitos são **tentativas de conter** o excesso.',
      '- **David Foster Wallace** escrevia "com o próprio sistema nervoso". *Infinite Jest* é uma obra em que cada nota de rodapé parece uma **tentativa de não morrer de lucidez**.',
      'A tese que o autor tira daí: nesses casos, **a estética é ética**. Não se trata de estilo, mas de **sobrevivência**: o que não se diz, devora.',
    ],
    questoes: Q['c11-u12'],
  },
  {
    id: 'c11-u13', capitulo: C, bloco: 'c11-b4', tipo: 'conteudo', minutos: 4, paginas: '130–131',
    titulo: 'Von Trier, Schiele, Nina Simone e Lynch',
    trecho: { de: 'c11-p25', ate: 'c11-p27' },
    texto: [
      '- **Lars von Trier**: filma a falha humana "com bisturi". Em *Melancolia*, a depressão é a única lucidez possível diante do fim; em *Dogville*, a maldade nasce da lógica da comunidade.',
      '- **Egon Schiele**: "não pintava corpos, pintava febres". O corpo aparece como **prisão sensível** de uma mente em chamas.',
      '- **Nina Simone**: no piano, o único lugar onde não precisava pedir licença para existir. Mulher negra e ativista, respondeu às interdições com **intensidade bruta**; *Mississippi Goddam* é denúncia e resistência.',
      '- **David Lynch**: universos em que a razão não basta, porque **o afeto vem antes da estrutura**.',
    ],
    questoes: Q['c11-u13'],
  },
  {
    id: 'c11-a3', capitulo: C, bloco: 'c11-b4', tipo: 'aplicacao', minutos: 5, paginas: '129–131',
    titulo: 'Aplicação: conversar sobre arte difícil',
    texto: [
      'Situação: um adolescente se fascina por artistas "pesados" e pergunta se gênio e sofrimento sempre andam juntos.',
      'Use o bloco: o autor **romantiza** o sofrimento? O que ele quer dizer com "a estética é ética"? Que diferença há entre **reconhecer** que a criação pode regular a dor e **idealizar** o colapso?',
      'Pense numa resposta que valorize a criação sem transformar o sofrimento em requisito do talento, e que deixe claro que pedir ajuda também é saída.',
    ],
    questoes: Q['c11-a3'],
    reflexao: 'Como você conversaria, em casa, sobre artistas que sofreram muito, sem passar a ideia de que sofrer é o preço do talento?',
  },

  // ───────────── Bloco 5 (pp. 131–134)
  {
    id: 'c11-u14', capitulo: C, bloco: 'c11-b5', tipo: 'conteudo', minutos: 4, paginas: '131',
    titulo: 'A hipersensibilidade não é mimo',
    trecho: { de: 'c11-p28', ate: 'c11-p29' },
    texto: [
      'Ser superdotado, para o autor, é perceber **vazios** onde os outros veem preenchimento: intuir o não dito, ouvir as **entrelinhas**, ler o silêncio em volta do texto. É uma dádiva estética que **cobra um preço** numa sociedade que valoriza só o visível e o produtivo.',
      'A frase forte do trecho: **"a hipersensibilidade não é mimo. É estrutura."** É sentir antes de pensar, captar antes de filtrar, sofrer antes de entender. **Não se escolhe** ser afetado.',
      'Por isso não adianta oferecer só **contenção** e adaptação normativa, que é o que escola, família e trabalho costumam fazer. A pessoa precisa de **espaço simbólico**: um lugar onde a intensidade seja tratada **como linguagem, não como erro**.',
    ],
    questoes: Q['c11-u14'],
  },
  {
    id: 'c11-u15', capitulo: C, bloco: 'c11-b5', tipo: 'conteudo', minutos: 4, paginas: '131',
    titulo: 'A dor que não está nos editais',
    trecho: { de: 'c11-p30', ate: 'c11-p31' },
    texto: [
      'Todo excesso carrega uma **dor muda**, que não pede socorro e se acumula em camadas, num mundo treinado na repetição.',
      'Essa dor **não aparece nos editais, indicadores e tabelas**. O Estado mal reconhece o talento regular e menos ainda o que **excede parâmetros**. O resultado é uma invisibilidade específica, o **"silêncio técnico"**.',
      'A crítica do autor: mais que **programas de aceleração**, que só "empurram mais depressa para o mesmo lugar", é urgente um **espaço simbólico**: escuta que **não patologize**, tempo **desacelerado**, silêncio entendido como linguagem em gestação e pensamento errático visto como **trilha, não falha**.',
      'Ele conclui que o problema **não está na criança** que pergunta demais, mas na estrutura que se organiza **para não ouvir**.',
    ],
    questoes: Q['c11-u15'],
  },
  {
    id: 'c11-u16', capitulo: C, bloco: 'c11-b5', tipo: 'conteudo', minutos: 5, paginas: '132',
    titulo: 'Respirador, contenção e cansaço',
    trecho: { de: 'c11-p32', ate: 'c11-p35' },
    texto: [
      'A linguagem artística **"não é adorno, é respirador"**: cada frase bem construída dá **alívio**.',
      'O artista superdotado **cria para não desaparecer**. Não é vaidade, é gesto **fisiológico**: quem sente demais precisa **dar forma** ao que o atravessa ou será desfeito por dentro.',
      'O **cansaço** que o autor descreve **não é físico**: é o desgaste de **ajustar o próprio compasso** ao do mundo, uma **tradução constante**. O cotidiano pede que a singularidade se torne compreensível, e a exaustão nasce do esforço de **se conter**.',
      'Essa dissonância entre sentir, pensar e poder expressar gera uma **fadiga que o sono não cura**.',
    ],
    questoes: Q['c11-u16'],
  },
  {
    id: 'c11-u17', capitulo: C, bloco: 'c11-b5', tipo: 'conteudo', minutos: 4, paginas: '132–133',
    titulo: 'Superdotação emocional: andar sem pele',
    trecho: { de: 'c11-p36', ate: 'c11-p37' },
    texto: [
      'Às vezes a genialidade parece **mais castigo que presente**. Enxergar demais cedo demais impede o encantamento, antecipa a frustração e torna a vida mais **pesada**, sobretudo quando **não há com quem dividir**.',
      'O autor destaca a **superdotação emocional**, que considera **menos visível** que a cognitiva e **mais dilacerante**: não é saber mais, é **sentir tudo com mais força**. A empatia vira ferida aberta e a injustiça entra na carne.',
      'A imagem: viver assim é como **andar sem pele**, em que qualquer toque reverbera como corte. Não há filtro; há **estratégias de sobrevivência**, e a arte é a dele.',
    ],
    questoes: Q['c11-u17'],
  },
  {
    id: 'c11-u18', capitulo: C, bloco: 'c11-b5', tipo: 'conteudo', minutos: 4, paginas: '133–134',
    titulo: 'Nomear é convocar à existência',
    trecho: { de: 'c11-p38', ate: 'c11-p42' },
    texto: [
      'Os livros do autor são **lugares de reencontro**. Criar é traduzir o indizível **sem simplificar**: dar forma ao caos é a maneira honesta de dizer que o mundo não comporta o que ele é.',
      'O **nome técnico** que lhe deram nunca bastou. Ele busca outro, "anterior ao idioma". E encerra: **nomear não é etiquetar, é convocar à existência**.',
      'O ensaio se apresenta como **escuta** e como registro de que, em meio ao excesso, **ainda é possível encontrar forma**; que a dor pode ter **contorno**; que há **beleza na lucidez ferida**; e que até o cansaço extremo pode virar partitura, **desde que alguém se disponha a ouvir**.',
      'O desejo final: que o texto sirva de **espelho e abrigo** para quem também caminha fora do compasso, e que alguém possa dizer "eu também sou assim", como **ressonância**, não como identidade fixa. Para quem sente demais, o fazer artístico é **um modo de continuar vivo**.',
    ],
    questoes: Q['c11-u18'],
  },
  {
    id: 'c11-a4', capitulo: C, bloco: 'c11-b5', tipo: 'aplicacao', minutos: 6, paginas: '131–134',
    titulo: 'Aplicação: um espaço simbólico em casa',
    texto: [
      'Situação: uma criança chora com notícias tristes, sofre por injustiças com colegas e se cansa muito depois de dias de convivência intensa. Os pais respondem com "você precisa ser mais forte" e com mais atividades.',
      'Use o bloco: o que o autor quer dizer com **"a hipersensibilidade não é mimo, é estrutura"**? Como seria um **espaço simbólico** em casa: escuta sem patologizar, tempo desacelerado, silêncio respeitado?',
      'Pense também no **cansaço de tradução**: a criança tem momentos em que não precisa se ajustar a ninguém?',
    ],
    questoes: Q['c11-a4'],
    reflexao: 'Escolha uma mudança pequena para esta semana que torne a casa um pouco mais "espaço simbólico" para alguém que sente demais.',
  },
];
