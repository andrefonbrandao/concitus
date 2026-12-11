// Capítulo 6 — Aspectos psicológicos da superdotação (Andressa R. de Queiroz Zanini), pp. 75–83. Paráfrase fiel ao livro.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap06';

const C = 6;

export const blocosCap06: Bloco[] = [
  { id: 'c6-b1', capitulo: C, titulo: 'Uma condição, não um transtorno' },
  { id: 'c6-b2', capitulo: C, titulo: 'Lado luz: forças psicológicas' },
  { id: 'c6-b3', capitulo: C, titulo: 'Lado sombra: vulnerabilidades' },
  { id: 'c6-b4', capitulo: C, titulo: 'Assincronia e dupla excepcionalidade' },
  { id: 'c6-b5', capitulo: C, titulo: 'Além do QI e considerações finais' },
];

export const unidadesCap06: Unidade[] = [
  // ───────────── Bloco 1 (pp. 75–76)
  {
    id: 'c6-u01', capitulo: C, bloco: 'c6-b1', tipo: 'conteudo', minutos: 4, paginas: '75',
    titulo: 'Condição, nomes e neurodivergência',
    trecho: { de: 'c6-p01', ate: 'c6-p03' },
    texto: [
      'A autora abre com uma distinção: a superdotação é uma **condição**, **não um transtorno** descrito na CID ou no DSM. Aparece com vários nomes: altas habilidades e superdotação (**AHSD**), talentos excepcionais, potencial elevado, altas capacidades.',
      'Ela **não cabe só no QI**. A autora a descreve como uma **neurodivergência "espaçosa"**, que reúne em muitas pessoas: **intensidade emocional, criatividade, curiosidade extrema, motivação para o que faz sentido** e inteligência fora da curva.',
      'Ela usa "neurodivergência" como **marco descritivo**, e **não como rótulo diagnóstico**: uma forma de compreender variações legítimas de processamento, sensibilidade e expressão.',
      'A crítica de fundo: os critérios formais de identificação se concentram em **habilidades mensuráveis**. Ficam de fora dimensões **emocionais, existenciais e sociais**, como propósito, intensidade e empatia, que pesam muito na vida real.',
    ],
    questoes: Q['c6-u01'],
  },
  {
    id: 'c6-u02', capitulo: C, bloco: 'c6-b1', tipo: 'conteudo', minutos: 3, paginas: '76',
    titulo: 'A superdotação de carne e osso',
    trecho: { de: 'c6-p04', ate: 'c6-p05' },
    texto: [
      'A imagem da **criança prodígio** da televisão ou do cientista "escolhido pelos deuses" nem sempre corresponde à superdotação real.',
      'Muitas vezes a autora a encontra em **adultos perdidos**, às vezes em **burnout** ou com queixas psicossomáticas, procurando o consultório. A condição passou **despercebida**, foi tratada como **problema** ou foi **negligenciada**.',
      'A tese do parágrafo: as dificuldades **não nascem de um transtorno**, mas da superdotação **sem reconhecimento e acolhimento**.',
      'O convite do capítulo: atravessar o **lado luz** e o **lado sombra** dessa experiência.',
    ],
    questoes: Q['c6-u02'],
  },
  {
    id: 'c6-a0', capitulo: C, bloco: 'c6-b1', tipo: 'aplicacao', minutos: 5, paginas: '75–76',
    titulo: 'Aplicação: condição ou problema?',
    texto: [
      'Situação: ao saber da identificação de uma criança, um parente pergunta: "Mas isso tem tratamento? Ela vai precisar tomar remédio?".',
      'Use o bloco: como a autora distingue **condição** de **transtorno**? E de onde, segundo ela, vêm as dificuldades que levam tantos adultos ao consultório?',
      'Pense numa resposta curta, sem negar que a criança pode precisar de apoio.',
    ],
    questoes: Q['c6-a0'],
    reflexao: 'Na sua família, superdotação é vista mais como prêmio, como problema ou como um jeito de ser? Que palavra você gostaria que fosse usada?',
  },

  // ───────────── Bloco 2 (pp. 76–77)
  {
    id: 'c6-u03', capitulo: C, bloco: 'c6-b2', tipo: 'conteudo', minutos: 3, paginas: '76',
    titulo: '"Parabéns!"?',
    trecho: { de: 'c6-p06', ate: 'c6-p07' },
    texto: [
      'Em inglês, superdotação é **giftedness**, de **gift** ("presente"), o que sugere um **dom** ou privilégio de nascença.',
      'Por isso, quando os pais contam à família que o filho foi identificado, muitas vezes ouvem um sonoro **"parabéns!"**.',
      'A autora pergunta: afinal, quais seriam os **privilégios** que vêm com a identificação? O bloco responde pelo lado das forças; o seguinte, pelo das fragilidades.',
    ],
    questoes: Q['c6-u03'],
  },
  {
    id: 'c6-u04', capitulo: C, bloco: 'c6-b2', tipo: 'conteudo', minutos: 3, paginas: '76',
    titulo: 'Aprender rápido e pensar em teia',
    trecho: { de: 'c6-p08', ate: 'c6-p08' },
    texto: [
      'Entre as forças mais valorizadas:',
      '- **facilidade e velocidade** para aprender, muitas vezes **sem repetição** (que pode até ser entediante);',
      '- **adaptabilidade cognitiva**, transitando entre áreas com desenvoltura;',
      '- **pensamento não linear**, também chamado arborizado, em rede, em teia ou divergente, que **conecta informações diversas** e dá profundidade.',
      'Em ambientes favoráveis, isso pode virar **soluções criativas "fora da caixa"** na ciência, nas artes, na tecnologia e nas relações humanas.',
    ],
    questoes: Q['c6-u04'],
  },
  {
    id: 'c6-u05', capitulo: C, bloco: 'c6-b2', tipo: 'conteudo', minutos: 4, paginas: '77',
    titulo: 'Transformar ideias em realizações',
    trecho: { de: 'c6-p09', ate: 'c6-p10' },
    texto: [
      'Superdotados bem desenvolvidos aparecem como escritores, inventores, matemáticos, pianistas, atletas. A ressalva da autora: **nem todos** chegam a esses exemplos, mas **em ambientes férteis** essa possibilidade se abre.',
      'Uma marca citada é a **aptidão para transformar ideias em realizações concretas**.',
      'O exemplo cotidiano é o do **imposto de renda**. Um adulto com AHSD que precisa declarar pela primeira vez pesquisa as regras, descobre como fazer **melhor e mais rápido** e já cria um **sistema para automatizar** as próximas. A tarefa vira **campo de experimentação**, às vezes com soluções mais objetivas que as de um contador experiente.',
    ],
    questoes: Q['c6-u05'],
  },
  {
    id: 'c6-u06', capitulo: C, bloco: 'c6-b2', tipo: 'conteudo', minutos: 4, paginas: '77',
    titulo: 'Forças silenciosas e desintegração positiva',
    trecho: { de: 'c6-p11', ate: 'c6-p12' },
    texto: [
      'Há também forças **mais silenciosas**: **resiliência** e **autorreflexão**, que permitem atravessar dissabores **sem perder o senso de identidade**, e a capacidade de **manter o foco em meio ao caos**.',
      'A disposição para **revisar caminhos, aprender com erros e se reconstruir** liga-se ao potencial criativo e ético e fortalece a **busca de sentido**.',
      'Aqui entra **Dabrowski** e sua **desintegração positiva**: crises internas (não exclusivas dos superdotados) **não são mera desordem**; podem ser **momentos de crescimento e reorganização da personalidade**.',
    ],
    questoes: Q['c6-u06'],
  },
  {
    id: 'c6-u07', capitulo: C, bloco: 'c6-b2', tipo: 'conteudo', minutos: 3, paginas: '77',
    titulo: 'Justiça, empatia e propósito',
    trecho: { de: 'c6-p13', ate: 'c6-p13' },
    texto: [
      'Além do desempenho cognitivo, muitas pessoas altamente capacitadas mostram **senso de justiça aguçado, empatia profunda** e forte orientação para **propósito**.',
      'Juntas com inteligência e criatividade, essas características formam o potencial de **transformação social** e **contribuição ética**.',
      'A ressalva importante: **não fazem parte dos critérios formais** de identificação e **não são universais**. Representam o **cenário ideal**, o modo como a condição pode florescer em sua melhor expressão.',
    ],
    questoes: Q['c6-u07'],
  },
  {
    id: 'c6-a1', capitulo: C, bloco: 'c6-b2', tipo: 'aplicacao', minutos: 5, paginas: '76–77',
    titulo: 'Aplicação: a crise como oportunidade',
    texto: [
      'Situação: uma criança muito exigente consigo passa por uma fase de questionar tudo, chora porque "o mundo é injusto" e reformula seus planos várias vezes. Os pais temem que algo esteja "quebrando".',
      'Use o bloco: o que a **desintegração positiva** de Dabrowski propõe sobre crises internas? Quais **forças silenciosas** (resiliência, autorreflexão, senso de justiça) aparecem na cena?',
      'Atenção: crise como oportunidade de crescimento não dispensa apoio. Sofrimento intenso ou prolongado pede ajuda profissional.',
    ],
    questoes: Q['c6-a1'],
    reflexao: 'Lembre uma crise de alguém da família que, olhando para trás, reorganizou algo para melhor. O que ajudou nessa travessia?',
  },

  // ───────────── Bloco 3 (pp. 78–79)
  {
    id: 'c6-u08', capitulo: C, bloco: 'c6-b3', tipo: 'conteudo', minutos: 3, paginas: '78',
    titulo: 'O preço de ser raro',
    trecho: { de: 'c6-p14', ate: 'c6-p15' },
    texto: [
      'Por que alguém não desejaria ser superdotado? A autora responde com a própria palavra: **raro**.',
      'Fazer parte de uma **minoria** tem um preço. Estar fora da maioria pode trazer **solidão, incompreensão** e a sensação constante de **não pertencer**.',
      'É nesse espaço que começam as **vulnerabilidades emocionais**.',
    ],
    questoes: Q['c6-u08'],
  },
  {
    id: 'c6-u09', capitulo: C, bloco: 'c6-b3', tipo: 'conteudo', minutos: 4, paginas: '78',
    titulo: 'Pertencimento',
    trecho: { de: 'c6-p16', ate: 'c6-p16' },
    texto: [
      'O ser humano é um **animal social**. Segundo **Baumeister e Leary**, citados pela autora, o **pertencimento** é uma motivação **universal**, tão essencial quanto comida e abrigo. Estudos recentes ligam sentir-se parte de um grupo ao **bem-estar** e ao desempenho.',
      'Para muitos superdotados, porém, a **busca por pares é frustrante**. A intensidade, a profundidade, a sensibilidade e os interesses específicos tornam mais raro o encontro com quem tem o mesmo nível de envolvimento.',
      'Sem esse encontro, surgem **solidão e isolamento**, fragilidades que atravessam a vida.',
    ],
    questoes: Q['c6-u09'],
  },
  {
    id: 'c6-u10', capitulo: C, bloco: 'c6-b3', tipo: 'conteudo', minutos: 3, paginas: '78',
    titulo: 'Alienígena e traumas',
    trecho: { de: 'c6-p17', ate: 'c6-p17' },
    texto: [
      'A autora lembra a frase existencialista **"o inferno são os outros"**: em ambientes que não reconhecem suas características, a convivência pode virar **sofrimento** em vez de pertencimento.',
      'Uma metáfora comum entre essas pessoas é sentir-se **um alienígena** fora do planeta de origem.',
      'Ela destaca também o peso dos **eventos traumáticos**, **amplificado** pelo modo intenso de ser e sentir, com potencial de **sufocar** as capacidades.',
    ],
    questoes: Q['c6-u10'],
  },
  {
    id: 'c6-u11', capitulo: C, bloco: 'c6-b3', tipo: 'conteudo', minutos: 3, paginas: '78',
    titulo: 'Perfeccionismo e identificação tardia',
    trecho: { de: 'c6-p18', ate: 'c6-p18' },
    texto: [
      '**Perfeccionismo** e **autocobrança** podem transformar conquistas em **exaustão**, com risco de **ansiedade e burnout**, sobretudo quando somados às exigências externas.',
      'Podem vir **crises existenciais e de identidade**, às vezes com **quadros depressivos** que pedem intervenção clínica.',
      'Isso tende a ser mais intenso em **adultos identificados tardiamente**, que percebem um **desalinho** entre suas capacidades e as oportunidades que tiveram.',
    ],
    questoes: Q['c6-u11'],
  },
  {
    id: 'c6-u12', capitulo: C, bloco: 'c6-b3', tipo: 'conteudo', minutos: 4, paginas: '79',
    titulo: 'Agridoce',
    trecho: { de: 'c6-p19', ate: 'c6-p19' },
    texto: [
      'A síntese da autora: a superdotação tem **sabor agridoce**. **Luz e sombra andam juntas**, e a mesma sensibilidade que fragiliza pode virar **virtude**.',
      'Exemplo: o **pensamento arborizado**, que gera conexões criativas, pode ficar **ansiogênico** quando acelerado e catastrófico. Aumenta as preocupações, dificulta "desligar" e prejudica até o **sono**.',
      'Daí a orientação: **desenvolver as forças sem esquecer de fortalecer as fragilidades**. E, para isso, entender a **assincronia**.',
    ],
    questoes: Q['c6-u12'],
  },
  {
    id: 'c6-a2', capitulo: C, bloco: 'c6-b3', tipo: 'aplicacao', minutos: 6, paginas: '78–79',
    titulo: 'Aplicação: a cabeça que não desliga',
    texto: [
      'Situação: uma criança de imaginação fértil não consegue dormir porque "fica pensando em tudo": no que pode dar errado amanhã, em notícias que ouviu, em perguntas sobre a morte. De dia, é a mesma cabeça que inventa histórias incríveis.',
      'Use o bloco: como o **pensamento arborizado** pode ser ao mesmo tempo força e fonte de **ansiedade**? O que significa "fortalecer as fragilidades" aqui, sem apagar a força?',
      'Pense também no **pertencimento**: essa criança tem com quem dividir o que pensa?',
    ],
    questoes: Q['c6-a2'],
    reflexao: 'Que espaço a sua rotina oferece para alguém "esvaziar a cabeça" antes de dormir? Quem, na família ou fora dela, é par para essa criança?',
  },

  // ───────────── Bloco 4 (pp. 79–80)
  {
    id: 'c6-u13', capitulo: C, bloco: 'c6-b4', tipo: 'conteudo', minutos: 4, paginas: '79',
    titulo: 'Assincronia',
    trecho: { de: 'c6-p20', ate: 'c6-p22' },
    texto: [
      '**Assincronia** é o traço central do desenvolvimento na AHSD: áreas **cognitivas, emocionais, sociais ou motoras** avançam em **ritmos diferentes**.',
      'O exemplo do livro: uma criança de **8 anos** conversa sobre a origem da existência como um professor universitário, lê desde os 3, se interessa por arte desde os 4, e mesmo assim pode ter **enorme dificuldade em tolerar um erro** ou **amarrar os cadarços**.',
      'O alerta: esse desajuste interno e externo é **natural** na condição, mas costuma ser confundido com **sinais de transtorno** por olhares desatentos.',
    ],
    questoes: Q['c6-u13'],
  },
  {
    id: 'c6-u14', capitulo: C, bloco: 'c6-b4', tipo: 'conteudo', minutos: 4, paginas: '79–80',
    titulo: 'Parece, mas não é',
    trecho: { de: 'c6-p23', ate: 'c6-p24' },
    texto: [
      'Tese da seção: **a superdotação não é um transtorno**. Suas manifestações podem **parecer** com quadros dos manuais:',
      '- **hiperfoco**, que lembra **TDAH**;',
      '- **oscilação emocional**, que evoca **bipolaridade**;',
      '- **intensidade à flor da pele**, confundida com **borderline**;',
      '- **dificuldades sociais**, próximas de **traços autísticos**.',
      'Mas **as causas não são as mesmas**: é uma **configuração particular de funcionamento**, intensa e assimétrica.',
      'Isso **não significa ausência de desafios**: potencial e vulnerabilidade **podem coexistir**. É a dupla excepcionalidade.',
    ],
    questoes: Q['c6-u14'],
  },
  {
    id: 'c6-u15', capitulo: C, bloco: 'c6-b4', tipo: 'conteudo', minutos: 5, paginas: '80',
    titulo: 'Dupla excepcionalidade',
    trecho: { de: 'c6-p25', ate: 'c6-p26' },
    texto: [
      '**Dupla excepcionalidade**: altas habilidades **junto** com transtornos do desenvolvimento ou de saúde mental **com impacto real** na vida. Exemplos citados: **TEA, TDAH, dislexia, transtorno bipolar** e alguns **transtornos de ansiedade** (generalizada, social, pânico) quando crônicos e com prejuízo significativo.',
      'Dois riscos opostos:',
      '- a capacidade fica **invisível** e a pessoa é vista só pela **vulnerabilidade**;',
      '- **características da superdotação** (como as sobre-excitabilidades) são **tomadas por patologia**, o que atrapalha tanto o reconhecimento quanto o tratamento.',
    ],
    questoes: Q['c6-u15'],
  },
  {
    id: 'c6-u16', capitulo: C, bloco: 'c6-b4', tipo: 'conteudo', minutos: 4, paginas: '80',
    titulo: 'Nem romantizar, nem patologizar',
    trecho: { de: 'c6-p27', ate: 'c6-p28' },
    texto: [
      'Exemplos da autora:',
      '- uma criança com **superdotação e TDAH** tem ideias criativas e raciocínio rápido, mas dificuldades sérias de **autorregulação e atenção**, e o professor vê **só o comportamento disruptivo**;',
      '- um adolescente com **altas capacidades e transtorno bipolar** pode ter sua produção intensa reduzida a **"sintoma"**, com o hiperfoco lido só como estado de ativação.',
      'A regra: observação clínica **minuciosa**. **Nem romantizar** (tratar o sofrimento como "preço do gênio") **nem patologizar** (apagar o potencial pelo diagnóstico).',
      'Essas pessoas precisam **ao mesmo tempo** de apoio aos talentos e de **suporte terapêutico** para as dificuldades, com manejo **individualizado**.',
    ],
    questoes: Q['c6-u16'],
  },
  {
    id: 'c6-a3', capitulo: C, bloco: 'c6-b4', tipo: 'aplicacao', minutos: 6, paginas: '79–80',
    titulo: 'Aplicação: TDAH, superdotação ou os dois?',
    texto: [
      'Situação: a escola diz que uma criança "não para quieta, interrompe e não termina nada" e sugere investigar TDAH. Em casa, ela passa horas concentrada em projetos próprios e faz perguntas muito acima da idade.',
      'Use o bloco: que **semelhança** o capítulo aponta entre hiperfoco e TDAH? Quais hipóteses ficam abertas: só superdotação, só TDAH ou **dupla excepcionalidade**?',
      'Pense nos dois erros: **romantizar** ("é só inteligente demais") e **patologizar** ("é só TDAH"). Só uma avaliação especializada responde.',
    ],
    questoes: Q['c6-a3'],
    reflexao: 'Diante de uma queixa da escola, qual é sua primeira reação: defender a criança ou concordar com o problema? Como manter as duas hipóteses abertas?',
  },

  // ───────────── Bloco 5 (pp. 81–83)
  {
    id: 'c6-u17', capitulo: C, bloco: 'c6-b5', tipo: 'conteudo', minutos: 4, paginas: '81',
    titulo: 'O que o QI não mede',
    trecho: { de: 'c6-p29', ate: 'c6-p31' },
    texto: [
      'Mesmo sem comorbidades, as pessoas superdotadas carregam **dimensões pouco mensuradas** por avaliações tradicionais: a condição transborda em vivências **emocionais, criativas, existenciais e éticas**.',
      'Durante muito tempo a superdotação foi vista **quase só pelo desempenho em testes**. O QI é relevante, mas **longe de cobrir toda a amplitude** do fenômeno.',
      'A ênfase nesse único marcador deixou **invisíveis** justamente os aspectos que mais influenciam a **adaptação ao mundo interno e externo**, "o que mais importa".',
    ],
    questoes: Q['c6-u17'],
  },
  {
    id: 'c6-u18', capitulo: C, bloco: 'c6-b5', tipo: 'conteudo', minutos: 5, paginas: '81–82',
    titulo: 'As características da Figura 1',
    trecho: { de: 'c6-p32', ate: 'c6-p33' },
    texto: [
      'A Figura 1 (no texto original) reúne características **frequentemente associadas** à superdotação, adaptadas de Renzulli e outros autores:',
      '- intensidade emocional e existencial;',
      '- criatividade em contextos reais, não só em testes;',
      '- curiosidade insaciável e busca de sentido;',
      '- consciência moral precoce e orientação para propósito;',
      '- assincronia entre áreas do desenvolvimento;',
      '- pensamento em teia;',
      '- leitura apurada do ambiente, de padrões e de intenções;',
      '- capacidade imaginativa, criativa e executiva;',
      '- potencial de destaque **quando há acolhimento e direcionamento**.',
      'A criatividade aparece **no cotidiano**: numa piada sagaz, numa solução prática e original. Essas dimensões exigem um olhar clínico e educacional mais amplo, que veja **talentos e necessidades de suporte**.',
    ],
    questoes: Q['c6-u18'],
  },
  {
    id: 'c6-u19', capitulo: C, bloco: 'c6-b5', tipo: 'conteudo', minutos: 4, paginas: '82',
    titulo: 'A conta não fecha',
    trecho: { de: 'c6-p34', ate: 'c6-p37' },
    texto: [
      'Estima-se que **2% a 5%** da população mundial seja superdotada, conforme critérios e instrumentos usados. A prevalência pode estar **subnotificada**: a identificação é complexa, **cara**, depende do profissional e é muitas vezes **inacessível** no Brasil desigual.',
      'Muita gente vive em **sobrevivência, negligência ou trauma**, o que dificulta a manifestação do potencial. A condição pode ficar **invisível** ou ser **confundida com transtornos psiquiátricos**.',
      'O dado brasileiro citado: o **Censo Escolar 2023** registrou apenas **38.019** alunos com altas habilidades, num país de mais de **200 milhões** de habitantes. Nas palavras da autora, **a conta não fecha**.',
    ],
    questoes: Q['c6-u19'],
  },
  {
    id: 'c6-u20', capitulo: C, bloco: 'c6-b5', tipo: 'conteudo', minutos: 4, paginas: '82–83',
    titulo: 'Onde ela também está',
    trecho: { de: 'c6-p38', ate: 'c6-p41' },
    texto: [
      'As perguntas finais da autora: quantos se reconheceriam com mais **informação, identificação e acolhimento**? Quantos talentos estão **adormecidos**?',
      'Além da criança de óculos que impressiona, a superdotação pode estar no **aluno "rebelde"** de um lar carente, no adulto que **abandonou os estudos** (talvez por dislexia e anos de bullying), na **avó criada na roça** que trabalhou desde cedo.',
      'Ela **não se define** por boletim, medalha ou salário. O que lhe dá sentido é a **conexão com o propósito** e o **engajamento autêntico**.',
      'A imagem final: até o Super-Homem tem sua **kriptonita**, e muitos passam a vida sem saber que poderiam "voar". O pedido é reconhecer a superdotação como **modo original de ser**, que precisa de **reconhecimento, acolhimento e oportunidades**.',
    ],
    questoes: Q['c6-u20'],
  },
  {
    id: 'c6-a4', capitulo: C, bloco: 'c6-b5', tipo: 'aplicacao', minutos: 6, paginas: '81–83',
    titulo: 'Aplicação: olhar a família inteira',
    texto: [
      'Situação: depois que uma criança é identificada, os pais começam a reconhecer traços parecidos em outras pessoas da família: um tio que largou a escola e virou um inventor autodidata; uma avó com leitura rápida das pessoas e senso de justiça inflexível.',
      'Use o bloco: quais características da **Figura 1** aparecem nessas histórias? O que o capítulo diz sobre superdotação **invisível**, fora do estereótipo escolar?',
      'Cuidado com conclusões: reconhecer traços não é diagnóstico. O ganho é olhar a família com mais **compreensão**.',
    ],
    questoes: Q['c6-a4'],
    reflexao: 'Há alguém na sua família, de outra geração, em quem você reconhece traços do capítulo? Isso muda a forma como você entende essa pessoa?',
  },
];
