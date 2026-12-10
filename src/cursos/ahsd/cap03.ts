// Capítulo 3 — Arquitetura genética na superdotação (Daiane Simão, Barbara Luisa Fermino), pp. 43–51.
// Texto em paráfrase, fiel ao livro, para estudo pessoal.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap03';

const C = 3;

export const blocosCap03: Bloco[] = [
  { id: 'c3-b1', capitulo: C, titulo: 'Superdotação como neurodiversidade' },
  { id: 'c3-b2', capitulo: C, titulo: 'Genético não é hereditário' },
  { id: 'c3-b3', capitulo: C, titulo: 'O modelo emergênico-epigenético' },
  { id: 'c3-b4', capitulo: C, titulo: 'Superdotação e autismo' },
  { id: 'c3-b5', capitulo: C, titulo: 'Diversidade genética, inclusão e cuidado' },
];

export const unidadesCap03: Unidade[] = [
  // ───────────── Bloco 1 — Introdução (pp. 43–45)
  {
    id: 'c3-u01', capitulo: C, bloco: 'c3-b1', tipo: 'conteudo', minutos: 4, paginas: '43',
    titulo: 'De desempenho a neurodiversidade',
    trecho: { de: 'c3-p01', ate: 'c3-p03' },
    texto: [
      'O capítulo começa com uma mudança de olhar. A superdotação foi associada por muito tempo a **alto desempenho acadêmico** ou a **indicadores de inteligência**. Hoje ela é cada vez mais entendida como uma **manifestação da neurodiversidade**.',
      'Nessa visão, a superdotação não se reduz a uma performance que se mede. Ela é a expressão de uma **arquitetura neurobiológica singular**, que resulta da interação de três coisas:',
      '- **predisposições genéticas**;',
      '- **mecanismos epigenéticos**;',
      '- **influências ambientais**.',
      'Por isso não é um traço único: é uma manifestação **multifacetada**, que pode ser **sutil ou intensa** e aparecer em diferentes domínios, cognitivos e sensoriais.',
      'As autoras partem das perguntas que surgem na clínica e nas famílias: é inata? A pessoa nasce ou se torna superdotada? É hereditário? Pode aparecer sem histórico na família? A confusão mais comum está em **tratar "genético" e "hereditário" como sinônimos**. A genética da superdotação **escapa à herança mendeliana simples**: é uma combinação **multifatorial** e altamente específica.',
    ],
    questoes: Q['c3-u01'],
  },
  {
    id: 'c3-u02', capitulo: C, bloco: 'c3-b1', tipo: 'conteudo', minutos: 4, paginas: '44',
    titulo: 'O modelo mais aceito, em resumo',
    trecho: { de: 'c3-p04', ate: 'c3-p05' },
    texto: [
      'Segundo as autoras, o modelo teórico **mais aceito** hoje para explicar essa complexidade é o **modelo emergênico-epigenético**, proposto por **Simonton**.',
      'A ideia de partida: certos traços **só aparecem quando vários genes interagem** de um jeito raro e nem sempre previsível; e essa interação é **modulada por fatores epigenéticos**, que regulam a expressão dos genes ao longo do desenvolvimento.',
      'Consequência: a superdotação **não seria a soma de talentos isolados**, mas o resultado da **orquestração** de uma arquitetura funcional única. Daí a **alta variabilidade entre pessoas**, mesmo quando dividem o mesmo ambiente familiar.',
      'A Figura 1 do livro mostra três domínios que se cruzam (genética, epigenética e ambiente) e põe a superdotação **na interseção** dos três. O bloco 3 volta a esse modelo com detalhes.',
    ],
    questoes: Q['c3-u02'],
  },
  {
    id: 'c3-u03', capitulo: C, bloco: 'c3-b1', tipo: 'conteudo', minutos: 4, paginas: '45',
    titulo: 'Parecidos por fora, distintos por dentro',
    trecho: { de: 'c3-p06', ate: 'c3-p06' },
    texto: [
      'O mesmo olhar ajuda a entender por que a superdotação às vezes **se parece** com outras formas de neurodivergência, como o **TEA** (transtorno do espectro autista) e o **TDAH**.',
      'Elas podem compartilhar características em certas redes cerebrais, como **hiperconectividade** ou **sensibilidade sensorial ampliada**. Mas os **caminhos genéticos** e os **perfis de maturação** neurológica são **distintos**.',
      'O contraste que o livro destaca:',
      '- no **autismo**, observa-se muitas vezes um padrão **precoce de especialização local**;',
      '- na **superdotação**, predomina uma **integração funcional mais ampla e progressiva**, que favorece a **flexibilidade cognitiva** e amplia o repertório de adaptação.',
      'Guarde a ideia: semelhança de superfície não quer dizer a mesma origem. O bloco 4 desenvolve isso.',
    ],
    questoes: Q['c3-u03'],
  },
  {
    id: 'c3-u04', capitulo: C, bloco: 'c3-b1', tipo: 'conteudo', minutos: 4, paginas: '45',
    titulo: 'Níveis, singularidade e o desafio prático',
    trecho: { de: 'c3-p07', ate: 'c3-p08' },
    texto: [
      'A diversidade genética envolvida combina com a **multiplicidade de expressões** da superdotação. Um exemplo são os **níveis**, que vão **de moderado a profundo** e influenciam tanto o funcionamento cognitivo quanto o perfil **emocional e sensorial**.',
      'Reconhecer que cada pessoa superdotada é diferente por sua composição genética é, para as autoras, **um ato de inclusão**: tira o foco da **expectativa de performance** e o põe na compreensão da **singularidade**, como parte legítima da neurodiversidade.',
      'Daí o desafio: não basta **identificar** a superdotação como diagnóstico. É preciso entender suas expressões como parte do desenvolvimento, **escutar as necessidades singulares** (cognitivas, sensoriais ou emocionais) e construir ambientes que promovam **saúde, autorregulação e bem-estar**.',
      'O que está em jogo: **ignorar** essa complexidade pode levar a **sofrimento, isolamento e desregulação afetiva**; **respeitá-la** dá à singularidade espaço de expressão saudável.',
    ],
    questoes: Q['c3-u04'],
  },
  {
    id: 'c3-u05', capitulo: C, bloco: 'c3-b1', tipo: 'conteudo', minutos: 3, paginas: '45',
    titulo: 'O alerta ético',
    trecho: { de: 'c3-p09', ate: 'c3-p09' },
    texto: [
      'O capítulo propõe também uma **reflexão ética**. O avanço das ciências biomoleculares dá instrumentos valiosos para entender o neurodesenvolvimento, mas traz **dois riscos**:',
      '- **reduzir a subjetividade humana a "algoritmos genéticos"**;',
      '- alimentar discursos **meritocráticos e eugênicos** com aparência de ciência.',
      'A resposta das autoras: pensar a genética da superdotação exige compromisso com o **cuidado**, a **diversidade** e a **escuta** do que há de mais particular em cada pessoa.',
    ],
    questoes: Q['c3-u05'],
  },
  {
    id: 'c3-a1', capitulo: C, bloco: 'c3-b1', tipo: 'aplicacao', minutos: 6, paginas: '43–45',
    titulo: 'Aplicação: "ele é assim porque é inteligente"',
    texto: [
      'Situação: numa reunião de família, alguém diz sobre uma criança da casa: "Esse aí é um gênio, vai ser o orgulho da família." A criança é muito rápida para aprender, mas também se irrita com barulho, chora com facilidade quando algo sai do planejado e passa semanas absorvida por um único assunto.',
      'Use o bloco: a frase olha para qual dimensão? O que o capítulo diz sobre tratar a superdotação como **expectativa de performance**? Que outras dimensões (sensorial, emocional) aparecem na descrição e pedem escuta?',
      'Lembre o risco apontado: ignorar a complexidade pode levar a sofrimento e isolamento.',
    ],
    questoes: Q['c3-a1'],
    reflexao: 'Na sua casa, quando se fala das habilidades de alguém, fala-se mais de desempenho ou de necessidades? O que mudaria se a conversa incluísse as duas coisas?',
  },

  // ───────────── Bloco 2 — Genético não é hereditário (pp. 45–47)
  {
    id: 'c3-u06', capitulo: C, bloco: 'c3-b2', tipo: 'conteudo', minutos: 4, paginas: '45–46',
    titulo: 'A suposição dos pais para os filhos',
    trecho: { de: 'c3-p10', ate: 'c3-p11' },
    texto: [
      'Quando se fala em genética da superdotação, é comum supor duas coisas:',
      '- pais superdotados **necessariamente** terão filhos superdotados;',
      '- uma criança **sem histórico familiar** claro **não pode** ter esse perfil.',
      'As autoras chamam essa associação direta entre hereditariedade e superdotação de **intuitiva, porém limitada e muitas vezes equivocada**.',
      'O que a ciência tem mostrado com robustez crescente: a superdotação envolve **fatores genéticos, sim**, mas eles **vão muito além da herança direta** de pais para filhos. E não se trata de um traço que **se intensifica a cada geração**.',
    ],
    questoes: Q['c3-u06'],
  },
  {
    id: 'c3-u07', capitulo: C, bloco: 'c3-b2', tipo: 'conteudo', minutos: 4, paginas: '46',
    titulo: 'Genético × hereditário',
    trecho: { de: 'c3-p12', ate: 'c3-p12' },
    texto: [
      'A distinção central do bloco:',
      '- **Genética**: a composição do **genoma de cada pessoa**, o conjunto de genes que codificam potenciais características biológicas.',
      '- **Hereditariedade**: a **transmissão** desses genes **entre gerações**.',
      'A frase-chave: **todo traço herdado é genético, mas nem todo traço genético é herdado**.',
      'Na superdotação, o que se observa é uma **combinação de variantes genéticas** que, juntas, modulam o neurodesenvolvimento. Mas a **expressão** dessa combinação depende de **múltiplos fatores ambientais e epigenéticos**.',
    ],
    questoes: Q['c3-u07'],
  },
  {
    id: 'c3-u08', capitulo: C, bloco: 'c3-b2', tipo: 'conteudo', minutos: 4, paginas: '46',
    titulo: 'Poligênico, não mendeliano',
    trecho: { de: 'c3-p13', ate: 'c3-p13' },
    texto: [
      'O contraste com doenças **monogênicas** ajuda:',
      '- as monogênicas seguem um padrão **mendeliano** clássico (dominante ou recessivo): um gene, uma regra de transmissão;',
      '- a superdotação segue um modelo **poligênico e multifatorial**: **vários genes** contribuem, e eles são **sensíveis à regulação epigenética** e à **influência do ambiente**.',
      'Consequência prática: uma criança pode expressar superdotação **mesmo que os pais não tenham os mesmos traços**. Não porque falte genética, mas porque **a combinação específica** de variantes e os fatores que ativam ou silenciam sua expressão **são únicos naquela pessoa**.',
    ],
    questoes: Q['c3-u08'],
  },
  {
    id: 'c3-u09', capitulo: C, bloco: 'c3-b2', tipo: 'conteudo', minutos: 5, paginas: '46',
    titulo: 'Epigenética: o que liga e desliga',
    trecho: { de: 'c3-p14', ate: 'c3-p14' },
    texto: [
      'A **epigenética** estuda as **modificações químicas** que regulam a expressão dos genes **sem alterar a sequência do DNA**. Ela explica por que certos genes são **ativados ou inibidos** ao longo da vida.',
      'Mecanismos epigenéticos mais estudados, segundo o livro:',
      '- **metilação do DNA**;',
      '- **modificação de histonas**;',
      '- ação de **microRNAs**.',
      'Todos são influenciados por variáveis como **nutrição, estresse, vínculos afetivos** e **experiências cognitivas precoces**.',
      'Isso explica por que pessoas com o **mesmo ambiente familiar** e genética **semelhante** podem expressar **níveis muito diferentes** de superdotação, ou nem expressá-la. A presença do traço depende **tanto** da constituição genética **quanto** das condições que **favorecem ou dificultam** sua expressão.',
    ],
    questoes: Q['c3-u09'],
  },
  {
    id: 'c3-u10', capitulo: C, bloco: 'c3-b2', tipo: 'conteudo', minutos: 3, paginas: '46–47',
    titulo: 'Probabilístico, não determinista',
    trecho: { de: 'c3-p15', ate: 'c3-p15' },
    texto: [
      'Conclusão do bloco: em vez de procurar um **"gene da superdotação"**, a ciência aponta para uma **predisposição configuracional**, isto é, que depende de como os fatores se combinam.',
      'A superdotação surge como fenômeno **não determinista, mas probabilístico**: a interação entre fatores biológicos e de contexto define **se** e **como** ela vai se manifestar.',
      'Por isso cada caso é único, e os profissionais precisam de uma **escuta** que leve em conta essa singularidade, da avaliação ao acompanhamento.',
      'Nota sobre o original: nesta passagem o livro impresso traz uma palavra truncada antes de "de predisposição"; o sentido da frase continua claro.',
    ],
    questoes: Q['c3-u10'],
  },
  {
    id: 'c3-a2', capitulo: C, bloco: 'c3-b2', tipo: 'aplicacao', minutos: 6, paginas: '45–47',
    titulo: 'Aplicação: "na nossa família ninguém é assim"',
    texto: [
      'Situação: os pais de uma criança com sinais claros de altas habilidades ouvem de um parente: "Impossível. Ninguém na nossa família é assim; deve ser só fase." Outro parente diz o contrário sobre um primo: "Com pais tão inteligentes, ele tem que ser superdotado também."',
      'Use o bloco: as duas frases cometem o mesmo erro. Qual? Como as ideias de **poligenia**, **combinação única** e **epigenética** respondem a cada uma?',
      'Pense também no que o bloco diz sobre o ambiente: nutrição, estresse, vínculos afetivos e experiências precoces influenciam a expressão.',
    ],
    questoes: Q['c3-a2'],
    reflexao: 'Que crenças sobre "herança" circulam na sua família a respeito de talento ou inteligência? Alguma delas pode estar fechando portas ou criando cobranças?',
  },

  // ───────────── Bloco 3 — O modelo emergênico-epigenético (pp. 47–48)
  {
    id: 'c3-u11', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 4, paginas: '47',
    titulo: 'Um potencial que depende do tempo',
    trecho: { de: 'c3-p16', ate: 'c3-p17' },
    texto: [
      'Com o avanço da genética comportamental e das neurociências, fica claro que a superdotação **não se explica por um gene ou marcador isolado**. Ela é o **resultado emergente** da interação entre muitos genes, vias epigenéticas e fatores ambientais.',
      'Por isso o livro a descreve como um **potencial neurofuncional** presente **desde o início do desenvolvimento**, que não é estático nem necessariamente evidente de imediato.',
      'A expressão desse potencial depende de três coisas:',
      '- o **tempo de maturação** cerebral;',
      '- a **sensibilidade do sistema nervoso às experiências**;',
      '- as **condições relacionais e ambientais** que **favorecem ou inibem** a manifestação.',
    ],
    questoes: Q['c3-u11'],
  },
  {
    id: 'c3-u12', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 4, paginas: '47',
    titulo: 'Bloom: o talento é cultivado',
    trecho: { de: 'c3-p18', ate: 'c3-p18' },
    texto: [
      'A visão é coerente com os estudos de **Bloom**: habilidades de alto desempenho **não surgem isoladas**. São construídas por **interações precoces** entre predisposição biológica, **estimulação ambiental** e **apoio emocional**.',
      'Estudando pessoas muito proficientes em várias áreas, Bloom mostrou que **o talento é cultivado**, e que o **reconhecimento** e o **suporte desde os primeiros anos** são fundamentais para que o potencial vire realização.',
      'A conclusão das autoras: a superdotação é **menos um ponto de partida fixo** e **mais uma trajetória em construção**, em que o biológico e o vivido se entrelaçam desde cedo.',
      'Para quem convive com a criança, esta é a parte mais acionável do capítulo: o ambiente e o apoio fazem parte da história.',
    ],
    questoes: Q['c3-u12'],
  },
  {
    id: 'c3-u13', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 4, paginas: '47',
    titulo: 'O que quer dizer "emergênico"',
    trecho: { de: 'c3-p19', ate: 'c3-p19' },
    texto: [
      'O modelo é de **Dean Keith Simonton**. O termo **"emergênico"** descreve fenômenos que **não se explicam pela simples soma** dos efeitos dos genes envolvidos: resultam de **interações muito específicas** entre variantes genéticas.',
      'Exemplos de capacidades que, assim, "emergem":',
      '- **raciocínio abstrato precoce**;',
      '- **sensibilidade sensorial refinada**;',
      '- **criatividade altamente divergente**.',
      'Elas dependem de **combinações genotípicas incomuns**, que **nem sempre se repetem**, o que ajuda a entender por que irmãos ou pais e filhos podem ser tão diferentes.',
    ],
    questoes: Q['c3-u13'],
  },
  {
    id: 'c3-u14', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 3, paginas: '47',
    titulo: 'A camada reguladora',
    trecho: { de: 'c3-p20', ate: 'c3-p20' },
    texto: [
      'No modelo, a **epigenética** é a **camada reguladora**: decide quais genes serão **ativados, silenciados** ou expressos em **intensidades diferentes** ao longo do desenvolvimento.',
      'Essa regulação **não muda a sequência do DNA**, mas **muda sua funcionalidade**, com efeito direto na estrutura e no funcionamento do cérebro.',
      'O resultado é uma **trajetória de desenvolvimento única**, marcada por configurações próprias de **conectividade neural**, **plasticidade sináptica** e **sensibilidade a estímulos** do ambiente.',
    ],
    questoes: Q['c3-u14'],
  },
  {
    id: 'c3-u15', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 5, paginas: '48',
    titulo: 'Uma propriedade emergente, com muitos perfis',
    trecho: { de: 'c3-p21', ate: 'c3-p21' },
    texto: [
      'No modelo emergênico-epigenético, a superdotação **não é um traço fixo**: é uma **propriedade emergente**, que pode se manifestar de modos diferentes conforme o **momento do desenvolvimento**, o **ambiente** e a **maturação** de sistemas cerebrais específicos.',
      'Isso explica por que **não há um padrão único** e por que muitas crianças superdotadas **não cabem** nos estereótipos de "gênio precoce" ou "aluno brilhante". Algumas mostram suas habilidades:',
      '- pela **linguagem**;',
      '- pelo **pensamento visual**;',
      '- pelo **domínio motor fino**;',
      '- pela **criatividade estética**;',
      '- por **padrões emocionais** profundamente elaborados.',
      'O livro cita **Betts e Neihart**, que descrevem **múltiplos perfis** de superdotação; a lista do capítulo inclui tipos **criativos, sensoriais, artísticos, intelectuais e globais**.',
    ],
    questoes: Q['c3-u15'],
  },
  {
    id: 'c3-u16', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 4, paginas: '48',
    titulo: 'Histórico familiar: nem exclui, nem valida',
    trecho: { de: 'c3-p22', ate: 'c3-p22' },
    texto: [
      'Por ser uma **emergência configuracional**, a superdotação **não segue uma lógica linear de herança**.',
      'Pais e mães podem carregar variantes que, **isoladamente, não expressam o traço**, mas que, **combinadas** de certo modo, resultam no perfil superdotado **nos filhos**.',
      'Daí a regra prática do livro: a **ausência de histórico familiar**',
      '- **não** deve ser usada como **fator que exclui** a superdotação;',
      '- **nem** como **critério para validar** um diagnóstico.',
    ],
    questoes: Q['c3-u16'],
  },
  {
    id: 'c3-u17', capitulo: C, bloco: 'c3-b3', tipo: 'conteudo', minutos: 4, paginas: '48',
    titulo: 'Heterogeneidade e síntese do modelo',
    trecho: { de: 'c3-p23', ate: 'c3-p24' },
    texto: [
      'O modelo também explica a **heterogeneidade** dos perfis. Ele é compatível com:',
      '- os **níveis** (moderado, alto, excepcional e profundo), definidos pela **frequência na população** e pelas **demandas de desenvolvimento** de cada grupo;',
      '- a distribuição das altas habilidades em **várias áreas** (linguagens, matemática, música, habilidades interpessoais, pensamento abstrato), cada uma podendo ligar-se a **circuitos e vias reguladoras próprios**.',
      'Síntese das autoras: a singularidade **não está só no resultado** que se observa, mas na **rota complexa** que o cérebro percorreu para chegar até ali. Sai de cena a busca por uma **"fórmula genética"**; entra a superdotação como **fenômeno de desenvolvimento neurobiológico sofisticado**, em que **combinação e contexto importam tanto quanto a predisposição**.',
    ],
    questoes: Q['c3-u17'],
  },
  {
    id: 'c3-a3', capitulo: C, bloco: 'c3-b3', tipo: 'aplicacao', minutos: 6, paginas: '47–48',
    titulo: 'Aplicação: o irmão "que não é igual"',
    texto: [
      'Situação: numa família, o filho mais velho foi identificado com altas habilidades na área acadêmica. A filha mais nova tira notas comuns, mas desenha com um domínio de detalhe impressionante, percebe nuances de cor que ninguém nota e reage com muita intensidade a músicas e filmes. Os adultos concluem: "o talento ficou com o mais velho".',
      'Use o bloco: o que o modelo emergênico-epigenético diz sobre irmãos com o mesmo ambiente e genética parecida? Quais **perfis** citados no capítulo combinam com a descrição da filha?',
      'Lembre Bloom: o que acontece com um potencial que não recebe reconhecimento nem apoio nos primeiros anos?',
    ],
    questoes: Q['c3-a3'],
    reflexao: 'Pense nas crianças da sua família: alguma tem habilidades que aparecem por caminhos menos óbvios (visual, motor fino, emocional)? Que reconhecimento ou estímulo concreto ela recebe hoje?',
  },

  // ───────────── Bloco 4 — Superdotação e autismo (pp. 48–50)
  {
    id: 'c3-u18', capitulo: C, bloco: 'c3-b4', tipo: 'conteudo', minutos: 4, paginas: '48–49',
    titulo: 'Dupla excepcionalidade e mascaramento',
    trecho: { de: 'c3-p25', ate: 'c3-p26' },
    texto: [
      'A **dupla excepcionalidade** é uma realidade clínica cada vez mais reconhecida: altas habilidades **coexistem** com condições como **TEA, TDAH ou dislexia**.',
      'O problema é o **mascaramento**, nos dois sentidos:',
      '- as manifestações da superdotação podem **esconder dificuldades** ligadas ao TEA;',
      '- sinais autísticos podem **ocultar um potencial elevado**.',
      'Resultado frequente: **diagnósticos tardios ou imprecisos**. Entender esse cruzamento é essencial para **evitar reducionismos** e dar o suporte adequado.',
    ],
    questoes: Q['c3-u18'],
  },
  {
    id: 'c3-u19', capitulo: C, bloco: 'c3-b4', tipo: 'conteudo', minutos: 5, paginas: '49',
    titulo: 'TEA: o modelo aditivo e a "teoria dos copos"',
    trecho: { de: 'c3-p27', ate: 'c3-p28' },
    texto: [
      'Superdotação e TEA podem ter **características fenotípicas** em comum (o que se vê): **hiperfoco**, **sensibilidade sensorial aumentada**, **atenção a detalhes**, padrões **atípicos de conectividade** cerebral. Mas a **origem genética e funcional é distinta**: o que parece igual pode vir de mecanismos muito diferentes.',
      'No **TEA**, a explicação mais aceita, segundo o livro, é o **modelo aditivo**, ilustrado pela **teoria dos copos**:',
      '- fatores genéticos e ambientais **se acumulam**;',
      '- quando um **limiar** é ultrapassado, o quadro clínico se manifesta ("transborda").',
      'Essa soma pode vir de **uma variante rara de grande efeito** ou de **várias variantes comuns de pequeno impacto**, com o ambiente como fator adicional de risco. Cada elemento somado **aproxima** a pessoa do transbordamento.',
    ],
    questoes: Q['c3-u19'],
  },
  {
    id: 'c3-u20', capitulo: C, bloco: 'c3-b4', tipo: 'conteudo', minutos: 4, paginas: '49',
    titulo: 'Superdotação: interação, não acúmulo',
    trecho: { de: 'c3-p29', ate: 'c3-p30' },
    texto: [
      'Na **superdotação**, o modelo mais compatível é o **emergênico-epigenético**. A lógica não é de **acúmulo**, mas de **interação sinérgica**: variantes moduladas por vias epigenéticas orquestram o neurodesenvolvimento de forma **única e imprevisível**. Em vez de "encher um copo", trata-se de **ativar combinações específicas**.',
      'Por que isso importa na prática: evita confundir **manifestações superficiais semelhantes** com a **mesma condição de base**. O exemplo do livro é o **hiperfoco**:',
      '- no **TEA**, costuma estar ligado à **rigidez cognitiva** e a **padrões repetitivos**;',
      '- na **superdotação**, aparece como **intensificação funcional orientada à exploração**, em geral **sem prejuízo global** do funcionamento adaptativo.',
    ],
    questoes: Q['c3-u20'],
  },
  {
    id: 'c3-u21', capitulo: C, bloco: 'c3-b4', tipo: 'conteudo', minutos: 4, paginas: '49–50',
    titulo: 'Origens diferentes, apoios diferentes',
    trecho: { de: 'c3-p31', ate: 'c3-p32' },
    texto: [
      'Se as origens são distintas (**aditiva** no TEA, **emergênico-epigenética** na superdotação), **o suporte também deve ser**. O livro dá o contraste:',
      '- no **TEA**, o manejo tende a privilegiar **estruturação, previsibilidade** e **mediação de habilidades sociais**;',
      '- na **superdotação**, é mais eficaz oferecer **estímulos desafiadores**, **oportunidades de aprofundamento** e **suporte para regulação emocional**.',
      'Entender a rota biológica ajuda a evitar **dois erros**: a **medicalização inadequada** e a **negligência** das necessidades de cada perfil.',
      'Na **dupla excepcionalidade**, não basta somar diagnósticos: é preciso ver onde os perfis **convergem** no que se observa e, ao mesmo tempo, **diferenciar os mecanismos**. Assim a pessoa **não fica invisível** e é reconhecida em toda a complexidade do seu perfil.',
    ],
    questoes: Q['c3-u21'],
  },
  {
    id: 'c3-a4', capitulo: C, bloco: 'c3-b4', tipo: 'aplicacao', minutos: 6, paginas: '48–50',
    titulo: 'Aplicação: o hiperfoco em casa',
    texto: [
      'Situação: uma criança passa semanas mergulhada em astronomia. Fala do assunto no jantar, pede livros, monta maquetes. Um familiar comenta: "Isso é coisa de autista, tem que levar num especialista." Outro rebate: "Que nada, é só inteligente demais."',
      'Use o bloco: que perguntas o capítulo sugere para distinguir o hiperfoco **orientado à exploração** do hiperfoco ligado a **rigidez e repetição**? O interesse se amplia e se conecta a outros temas? Há prejuízo no funcionamento do dia a dia?',
      'Lembre também a dupla excepcionalidade: as duas leituras podem ser verdadeiras ao mesmo tempo, e só uma avaliação especializada esclarece. Este exercício não substitui essa avaliação.',
    ],
    questoes: Q['c3-a4'],
    reflexao: 'Diante de um comportamento intenso de uma criança da família, você tende a ler primeiro como "dom" ou como "problema"? O que o capítulo sugere sobre olhar os dois lados antes de concluir?',
  },

  // ───────────── Bloco 5 — Diversidade genética, inclusão e considerações finais (pp. 50–51)
  {
    id: 'c3-u22', capitulo: C, bloco: 'c3-b5', tipo: 'conteudo', minutos: 4, paginas: '50',
    titulo: 'Um mosaico, não um gene',
    trecho: { de: 'c3-p33', ate: 'c3-p35' },
    texto: [
      'A compreensão atual se afasta da ideia de um **traço unitário e fixo**: a **diversidade genética e epigenética** é a base da **variabilidade** dos perfis. Em vez de "o gene da superdotação", há um **mosaico de variantes comuns e raras**, combinadas de formas únicas.',
      'Consequência clínica: evitar **enquadramentos rígidos** e identificação simplificada, como a baseada **só no QI**. Cada perfil tem uma **assinatura neurobiológica própria**, e por isso **as necessidades de suporte não podem ser uniformes**:',
      '- para alguns, a prioridade é a **regulação emocional**;',
      '- para outros, **contextos de aprofundamento** cognitivo;',
      '- para outros, o **equilíbrio entre habilidades criativas e funcionais**.',
      'Essa individualização é crucial para reduzir riscos de **sofrimento psíquico, tédio escolar e isolamento social**.',
    ],
    questoes: Q['c3-u22'],
  },
  {
    id: 'c3-u23', capitulo: C, bloco: 'c3-b5', tipo: 'conteudo', minutos: 3, paginas: '50',
    titulo: 'O plano ético: inclusão, não hierarquia',
    trecho: { de: 'c3-p36', ate: 'c3-p37' },
    texto: [
      'No plano **ético e social**, ver a superdotação pela ótica da diversidade genética favorece uma perspectiva **inclusiva**: em vez de **padrões normativos** ou **hierarquia de talentos**, valoriza-se a **singularidade** de cada configuração.',
      'Isso evita **interpretações eugênicas** e reforça a superdotação como parte legítima da **neurodiversidade humana**, com direito a **adaptações, respeito e acolhimento**.',
      'O objetivo final não é só **identificar** habilidades excepcionais, mas garantir que essas pessoas possam se desenvolver de forma **saudável, integrada e autorrealizada**.',
      'Fecho da seção: a diversidade genética **não é obstáculo**; é justamente o que permite tantas formas de superdotação, e por isso é **chave para a inclusão** e para um cuidado clínico responsável.',
    ],
    questoes: Q['c3-u23'],
  },
  {
    id: 'c3-u24', capitulo: C, bloco: 'c3-b5', tipo: 'conteudo', minutos: 4, paginas: '51',
    titulo: 'Perceber, processar, responder',
    trecho: { de: 'c3-p38', ate: 'c3-p40' },
    texto: [
      'Nas considerações finais, as autoras dizem que a experiência clínica mostra que entender a diversidade genética **não é detalhe acadêmico**: é **ferramenta de cuidado**.',
      'Todo funcionamento humano parte de **três dimensões interligadas**:',
      '- a forma de **perceber** o ambiente;',
      '- a capacidade de **processar** informações;',
      '- a **resposta** que se organiza a partir disso.',
      'Na superdotação, as três operam de maneira **diferenciada**. A **epigenética** funciona como um **maestro**: em vez de agir sobre um gene isolado, regula o sistema todo, modulando a **intensidade das percepções**, a **velocidade de processamento** e a **profundidade das respostas**.',
      'Por isso o superdotado **não só raciocina de outro jeito, mas vive o mundo** com outra percepção e integração. O capítulo não detalha genes, mas registra que as evidências apontam os **loci** (regiões do genoma) associados à superdotação como ligados a funções de **regulação sensorial, cognitiva e adaptativa**.',
    ],
    questoes: Q['c3-u24'],
  },
  {
    id: 'c3-u25', capitulo: C, bloco: 'c3-b5', tipo: 'conteudo', minutos: 3, paginas: '51',
    titulo: 'Cuidar da pessoa inteira',
    trecho: { de: 'c3-p41', ate: 'c3-p42' },
    texto: [
      'Ver a superdotação como parte da **neurodiversidade** é assumir que ela **não é só um marcador de desempenho** acadêmico ou intelectual, mas uma **forma singular de organização neurobiológica e existencial**.',
      'Para os profissionais, isso é um convite a uma **saúde de precisão**, que considere a pessoa **por inteiro**: biológica, sensorial, emocional e social.',
      'A mensagem final: bem compreendida, a genética **não serve para reduzir** a pessoa a determinismos, e sim para **ampliar o cuidado**. Reconhecer a superdotação como **neurodivergência legítima** é oferecer suporte para **bem-estar, pertencimento e autorrealização**, tratando as diferenças como **singularidades, e não como exceção**.',
    ],
    questoes: Q['c3-u25'],
  },
  {
    id: 'c3-a5', capitulo: C, bloco: 'c3-b5', tipo: 'aplicacao', minutos: 6, paginas: '50–51',
    titulo: 'Aplicação: o apoio sob medida',
    texto: [
      'Situação: duas crianças da mesma família têm altas habilidades. Uma se desregula com facilidade: frustrações viram crises longas. A outra está entediada na escola, terminou o conteúdo do ano em poucas semanas e começou a desligar das aulas. Os pais pensam em dar às duas "o mesmo programa de estímulo".',
      'Use o bloco: o que o capítulo diz sobre necessidades **não uniformes**? Qual seria a prioridade para cada uma, segundo a lista do livro (regulação emocional, aprofundamento, equilíbrio entre criativo e funcional)?',
      'Pense nas três dimensões (perceber, processar, responder): em qual delas cada criança parece precisar de mais suporte?',
    ],
    questoes: Q['c3-a5'],
    reflexao: 'Se você tivesse de escolher uma única prioridade de apoio para cada criança da sua família neste momento, qual seria, e por quê?',
  },
];
