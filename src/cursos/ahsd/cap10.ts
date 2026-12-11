// Capítulo 10 — Afetividade e sexualidade na superdotação: intensidade, vulnerabilidade e criação de sentido
// (Daiane Simão, Jefferson Soares da Silva), pp. 117–124. Paráfrase fiel ao livro.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap10';

const C = 10;

export const blocosCap10: Bloco[] = [
  { id: 'c10-b1', capitulo: C, titulo: 'Um tema pouco falado' },
  { id: 'c10-b2', capitulo: C, titulo: 'Sensorialidade, corpo e prazer' },
  { id: 'c10-b3', capitulo: C, titulo: 'Vulnerabilidade e plasticidade afetiva' },
  { id: 'c10-b4', capitulo: C, titulo: 'Diversidade, autenticidade e pertencimento' },
  { id: 'c10-b5', capitulo: C, titulo: 'Afetividade, identidade e amor' },
];

export const unidadesCap10: Unidade[] = [
  // ───────────── Bloco 1 (pp. 117–118)
  {
    id: 'c10-u01', capitulo: C, bloco: 'c10-b1', tipo: 'conteudo', minutos: 4, paginas: '117',
    titulo: 'Afetividade com outra arquitetura',
    trecho: { de: 'c10-p01', ate: 'c10-p03' },
    texto: [
      'Afetividade e sexualidade fazem parte de toda experiência humana. Na superdotação, dizem os autores, podem ter **expressões singulares**, porque se apoiam numa **arquitetura neurofisiológica** que percebe, processa e responde ao mundo de outro modo.',
      'Isso afeta como os **vínculos** se constroem, que tipo de **prazer** se busca e como **corpo e intimidade** são vividos.',
      'Da prática clínica, os autores relatam hipersensibilidades que interferem na vida íntima, como:',
      '- **aversão** a certos cheiros, sons ou toques;',
      '- necessidade de **silêncio e solitude** depois de interações intensas;',
      '- uma excitabilidade particular: estímulos **repetitivos** incomodam, mas, passado um limiar, a experiência pode ser muito intensa.',
      'A mesma configuração explicaria por que o prazer de **ler, apreciar arte, conhecer ou conversar** é descrito por muitos como **comparável ou até maior** que o prazer sexual.',
    ],
    questoes: Q['c10-u01'],
  },
  {
    id: 'c10-u02', capitulo: C, bloco: 'c10-b1', tipo: 'conteudo', minutos: 4, paginas: '117–118',
    titulo: 'Sentido, riscos e o objetivo do capítulo',
    trecho: { de: 'c10-p04', ate: 'c10-p05' },
    texto: [
      'A afetividade **não se reduz ao físico**: muitos buscam **sentido, reciprocidade e autenticidade**, encontros que sejam também **intelectuais, éticos e existenciais**.',
      'Essa intensidade convive com **vulnerabilidades**:',
      '- tendência a **se conformar ao outro** para pertencer;',
      '- **ingenuidade social**, que facilita relações **abusivas**;',
      '- exposição pela **empatia** acentuada.',
      'Sobre diversidade sexual, os autores observam que, ao ver o outro em **várias camadas**, muitos priorizam a **qualidade da conexão** sobre convenções e categorias fixas. Para alguns, isso abre espaço à diversidade; para outros, a **períodos de assexualidade** ou vivências mais fluidas.',
      'O objetivo declarado é **reflexivo, não normativo**: reconhecer essas singularidades para **acolher e cuidar** melhor.',
    ],
    questoes: Q['c10-u02'],
  },
  {
    id: 'c10-a0', capitulo: C, bloco: 'c10-b1', tipo: 'aplicacao', minutos: 5, paginas: '117–118',
    titulo: 'Aplicação: o adolescente que "não liga" para namoro',
    texto: [
      'Situação: um adolescente da família passa as festas conversando por horas com uma única pessoa sobre filosofia e ciência. Não demonstra interesse por "ficar" e diz que acha a maioria das conversas da turma vazia. Os parentes fazem piada e perguntam se "tem algo errado".',
      'Use o bloco: o que os autores dizem sobre a busca por **sentido** e por **conexão intelectual** na afetividade? O capítulo trata essas diferenças como problema a corrigir?',
      'Pense no peso das **piadas de família** sobre a vida afetiva de um adolescente.',
    ],
    questoes: Q['c10-a0'],
    reflexao: 'Que comentários sobre namoro e afetividade circulam nas reuniões da sua família? Eles abrem espaço para jeitos diferentes de se relacionar?',
  },

  // ───────────── Bloco 2 (pp. 118–120)
  {
    id: 'c10-u03', capitulo: C, bloco: 'c10-b2', tipo: 'conteudo', minutos: 3, paginas: '118',
    titulo: 'As cinco hiperexcitabilidades',
    trecho: { de: 'c10-p06', ate: 'c10-p07' },
    texto: [
      'Afetividade e sexualidade na superdotação **não são extensão do intelecto**, como o senso comum supõe. Precisam ser vistas na sua singularidade **neurobiológica e existencial**.',
      'Os autores retomam **Dabrowski** (Teoria da Desintegração Positiva) e as **hiperexcitabilidades**: respostas mais intensas em **cinco áreas**:',
      '- psicomotora;',
      '- sensorial;',
      '- intelectual;',
      '- imaginativa;',
      '- emocional.',
    ],
    questoes: Q['c10-u03'],
  },
  {
    id: 'c10-u04', capitulo: C, bloco: 'c10-b2', tipo: 'conteudo', minutos: 3, paginas: '118',
    titulo: 'Fascínio e resistência sensorial',
    trecho: { de: 'c10-p08', ate: 'c10-p08' },
    texto: [
      'Na intimidade, a **hipersensibilidade sensorial** tem papel central: odores, sons, texturas e toques podem ser vividos com intensidade aumentada, **ora como prazer refinado, ora como desconforto ou aversão**.',
      'Há relatos de incômodo com **cheiros** (inclusive perfumes), com **sons repetitivos** e de aversão a toques em certas regiões.',
      'Por outro lado, vencida a barreira sensorial inicial, o prazer pode ser vivido com **intensidade incomum**, que os autores associam à excitabilidade neurofisiológica aumentada.',
    ],
    questoes: Q['c10-u04'],
  },
  {
    id: 'c10-u05', capitulo: C, bloco: 'c10-b2', tipo: 'conteudo', minutos: 4, paginas: '119',
    titulo: 'Nem todo prazer é sexual',
    trecho: { de: 'c10-p09', ate: 'c10-p10' },
    texto: [
      'Segundo os autores, pesquisas indicam que superdotados podem ter satisfação muito alta em atividades **intelectuais, criativas e estéticas**, comparável ou superior ao prazer sexual.',
      'Eles relacionam isso à **dopamina** e à **ocitocina**, que nessas pessoas pareceriam operar em circuitos **mais sensíveis à estimulação cognitiva e estética**. É uma hipótese explicativa do capítulo.',
      'Conclusão do trecho: o corpo é **interface sensorial**, canal de prazer e **metáfora**. Por isso os vínculos costumam pedir também **profundidade intelectual, ética e simbólica** para que a intimidade seja plena.',
    ],
    questoes: Q['c10-u05'],
  },
  {
    id: 'c10-u06', capitulo: C, bloco: 'c10-b2', tipo: 'conteudo', minutos: 4, paginas: '119',
    titulo: 'O David de Michelangelo',
    trecho: { de: 'c10-p11', ate: 'c10-p13' },
    texto: [
      'Na experiência superdotada, o corpo é também **metáfora** de potência, vulnerabilidade e transcendência.',
      'A imagem escolhida é o **David** de Michelangelo (1501–1504): a **força contida** antes do movimento, o detalhe anatômico e uma nudez que **não se reduz à sensualidade**, mas vira linguagem estética e espiritual.',
      'Assim, muitos vivem o encontro afetivo em **várias camadas** (sensoriais, intelectuais, emocionais, simbólicas), e o outro é **convite à criação de sentido**.',
      'Com as hiperexcitabilidades de Dabrowski, isso gera contrastes: um **toque** pode ser sentido como invasivo, enquanto uma **conversa significativa** desperta prazer intenso.',
    ],
    questoes: Q['c10-u06'],
  },
  {
    id: 'c10-u07', capitulo: C, bloco: 'c10-b2', tipo: 'conteudo', minutos: 3, paginas: '120',
    titulo: 'Intensidade e risco',
    trecho: { de: 'c10-p14', ate: 'c10-p15' },
    texto: [
      'Experiências afetivas intensas podem ser também **espaços de risco**:',
      '- pela **ingenuidade social**, que expõe a vínculos abusivos;',
      '- pela abertura a formas de relação que **desafiam normas tradicionais**.',
      'Segundo os autores, a sensibilidade ampliada favorece abertura à **diversidade sexual e de gênero**, porque o vínculo se dirige aos **significados, valores e propósitos** do outro, e não só ao corpo.',
      'Síntese: na superdotação, a sexualidade é vista como **experiência simbólica e criadora**, não só prática ou instinto.',
    ],
    questoes: Q['c10-u07'],
  },
  {
    id: 'c10-a1', capitulo: C, bloco: 'c10-b2', tipo: 'aplicacao', minutos: 5, paginas: '118–120',
    titulo: 'Aplicação: o beijo da tia',
    texto: [
      'Situação: uma criança muito sensível a cheiros e toques foge dos beijos e abraços de alguns parentes, especialmente de quem usa perfume forte. Os adultos dizem que ela é "mal-educada" e insistem que cumprimente todos com beijo.',
      'Use o bloco: o que o capítulo diz sobre a **hipersensibilidade sensorial** fazer o toque e o cheiro serem vividos como **aversão**?',
      'Como respeitar o **corpo** da criança e ainda ensinar cortesia (aceno, "oi", toque de mão)? Lembre que o capítulo associa **conformar-se ao outro** a riscos de vulnerabilidade mais tarde.',
    ],
    questoes: Q['c10-a1'],
    reflexao: 'Na sua família, a criança pode escolher como cumprimentar? O que mudaria se ela pudesse?',
  },

  // ───────────── Bloco 3 (pp. 120–121)
  {
    id: 'c10-u08', capitulo: C, bloco: 'c10-b3', tipo: 'conteudo', minutos: 4, paginas: '120',
    titulo: 'Brilhante no trabalho, "ingênuo" no amor',
    trecho: { de: 'c10-p16', ate: 'c10-p17' },
    texto: [
      'As trajetórias afetivas são marcadas por **intensidade e vulnerabilidade**. A empatia ampliada permite vínculos profundos, mas também expõe a **frustrações e abusos**.',
      'Um relato frequente: pessoas muito inteligentes e bem-sucedidas no estudo ou no trabalho se sentem **"ingênuas" ou "infantis"** nos relacionamentos íntimos.',
      'A explicação: o **desenvolvimento emocional nem sempre acompanha** o cognitivo, como já apontava Dabrowski. **O adulto também pode ter assincronias.**',
    ],
    questoes: Q['c10-u08'],
  },
  {
    id: 'c10-u09', capitulo: C, bloco: 'c10-b3', tipo: 'conteudo', minutos: 3, paginas: '120',
    titulo: 'Plasticidade afetiva',
    trecho: { de: 'c10-p18', ate: 'c10-p18' },
    texto: [
      'Um mecanismo central é a **plasticidade afetiva**: acostumados a se sentir "fora da curva", superdotados tendem a **ajustar-se ao outro** em busca de reciprocidade e pertencimento.',
      'O risco: **diluir temporariamente a própria identidade**.',
      'O lado bom: a mesma abertura traz **crescimento, descoberta e renovação**, desde que sem perder a **autenticidade**.',
    ],
    questoes: Q['c10-u09'],
  },
  {
    id: 'c10-u10', capitulo: C, bloco: 'c10-b3', tipo: 'conteudo', minutos: 4, paginas: '120–121',
    titulo: 'Sapiossexualidade e assexualidade',
    trecho: { de: 'c10-p19', ate: 'c10-p20' },
    texto: [
      'Segundo os autores, estudos mostram que superdotados tendem a valorizar a **inteligência do parceiro** como critério central, mais que a população geral. Isso se aproxima da ideia de **sapiossexualidade**: atração guiada sobretudo pela **mente e pela troca intelectual**.',
      'Em outros casos, há expressão **mais restrita ou assexuada**, que os autores associam à **rigidez cognitiva** ou à **canalização do desejo** para atividades intelectuais e criativas.',
      'Estudos qualitativos citados mostram que **vínculos afetivos profundos** podem existir **independentemente da atração sexual**.',
    ],
    questoes: Q['c10-u10'],
  },
  {
    id: 'c10-a2', capitulo: C, bloco: 'c10-b3', tipo: 'aplicacao', minutos: 6, paginas: '120–121',
    titulo: 'Aplicação: quando se anular vira hábito',
    texto: [
      'Situação: uma jovem adulta da família, brilhante na faculdade, muda de gostos, amigos e opiniões a cada relacionamento, aceita controle do parceiro ("ele só se preocupa") e diz que "não sabe ser namorada direito".',
      'Use o bloco: como a **plasticidade afetiva** e a **assincronia** ajudam a entender a cena? Onde está o risco de **vínculo abusivo**?',
      'Pense numa conversa que ofereça apoio **sem julgamento**. Em situação de risco, há serviços especializados que podem orientar a família.',
    ],
    questoes: Q['c10-a2'],
    reflexao: 'Como as pessoas da sua família aprendem, desde cedo, que podem discordar de quem amam sem perder o vínculo?',
  },

  // ───────────── Bloco 4 (p. 121)
  {
    id: 'c10-u11', capitulo: C, bloco: 'c10-b4', tipo: 'conteudo', minutos: 4, paginas: '121',
    titulo: 'Fora da curva desde cedo',
    trecho: { de: 'c10-p21', ate: 'c10-p23' },
    texto: [
      'Para crianças, adolescentes e adultos superdotados, estar "fora da curva" pode **nutrir curiosidade e autenticidade** ou **doer**, pelo esforço constante de se conformar para caber.',
      'Desde cedo aparecem **assincronias**: maturidade intelectual avançada junto com **vulnerabilidade emocional**, **literalidade** nas interações e **rigidez** diante da ambiguidade.',
      'O pedido dos autores: não ler isso só como dificuldade, mas como **modo singular de processar o mundo**, e reconhecê-lo para evitar que a sensibilidade vire **sofrimento ou isolamento**.',
    ],
    questoes: Q['c10-u11'],
  },
  {
    id: 'c10-u12', capitulo: C, bloco: 'c10-b4', tipo: 'conteudo', minutos: 3, paginas: '121',
    titulo: 'As mesmas assincronias no adulto',
    trecho: { de: 'c10-p24', ate: 'c10-p24' },
    texto: [
      'No adulto, as assincronias aparecem como:',
      '- dificuldade com **regras sociais implícitas**;',
      '- desconforto com **relações superficiais**;',
      '- tendência a **se anular** em busca de reciprocidade.',
      'Mas, com **acolhimento e espaço para ser autêntico**, a intensidade vira **vínculos profundos, criatividade relacional e abertura à diversidade**.',
    ],
    questoes: Q['c10-u12'],
  },
  {
    id: 'c10-u13', capitulo: C, bloco: 'c10-b4', tipo: 'conteudo', minutos: 3, paginas: '121',
    titulo: 'O papel da família',
    trecho: { de: 'c10-p25', ate: 'c10-p26' },
    texto: [
      'O papel de **pais, familiares, educadores e profissionais** não é **normalizar ou enquadrar** essas vivências, mas **cultivar ambientes** em que a singularidade floresça.',
      'Os recursos que o capítulo destaca: **escuta, validação** e **curiosidade** pelo modo como o outro sente e dá sentido ao mundo. Eles fortalecem o **pertencimento** e a saúde emocional.',
      'Ideia final do bloco: **autenticidade e vulnerabilidade não são opostas**. Integradas em relações **seguras e respeitosas**, permitem viver afetividade e sexualidade como **encontro verdadeiro**, e não como conformidade.',
    ],
    questoes: Q['c10-u13'],
  },
  {
    id: 'c10-a3', capitulo: C, bloco: 'c10-b4', tipo: 'aplicacao', minutos: 6, paginas: '121',
    titulo: 'Aplicação: escutar antes de enquadrar',
    texto: [
      'Situação: um adolescente da família diz que ainda não sabe bem do que gosta nem se gosta de alguém "desse jeito", e que se sente diferente dos amigos. Os adultos reagem com pressa de rotular, em qualquer direção.',
      'Use o bloco: o que o capítulo diz sobre o papel da família, que é **não normalizar nem enquadrar**? Como ficam **escuta, validação e curiosidade** na prática?',
      'Pense numa resposta que garanta **segurança e respeito** sem fechar o assunto.',
    ],
    questoes: Q['c10-a3'],
    reflexao: 'Se alguém da sua casa trouxesse uma dúvida íntima, qual seria a sua primeira frase? Ela abriria ou fecharia a conversa?',
  },

  // ───────────── Bloco 5 (pp. 121–124)
  {
    id: 'c10-u14', capitulo: C, bloco: 'c10-b5', tipo: 'conteudo', minutos: 4, paginas: '121–122',
    titulo: 'Afetividade como eixo da identidade',
    trecho: { de: 'c10-p27', ate: 'c10-p29' },
    texto: [
      'A afetividade é **eixo da identidade**, não só parte das relações. Na superdotação, é atravessada por **mais intensidade emocional** e por **crises existenciais mais frequentes**.',
      'Os autores pedem que essa vulnerabilidade **não seja vista como fragilidade**, mas como consciência mais profunda da própria condição.',
      'Nos vínculos, isso aparece como **exigência alta** de reciprocidade, autenticidade e profundidade. A compatibilidade é avaliada também por **valores, ética e propósito**.',
      'Somada ao **perfeccionismo**, essa exigência pode dificultar relações estáveis quando o outro não corresponde a essa expectativa de "inteireza".',
    ],
    questoes: Q['c10-u14'],
  },
  {
    id: 'c10-u15', capitulo: C, bloco: 'c10-b5', tipo: 'conteudo', minutos: 4, paginas: '122',
    titulo: 'Jung e a individuação',
    trecho: { de: 'c10-p30', ate: 'c10-p32' },
    texto: [
      'A afetividade também é **pessoal e existencial**: tem a ver com como cada um elabora sua trajetória e encontra sentido.',
      'Os autores recorrem a **Jung**: a **individuação** é a jornada de integração da psique, com equilíbrio entre **anima e animus** (os arquétipos do feminino e do masculino), levando a mais **completude**.',
      'Daí a tese: o **amor autêntico ao outro** só é possível após um **encontro profundo consigo mesmo**. Na superdotação, essa jornada vem com mais intensidade, perguntas filosóficas e busca de **coerência entre pensar, sentir e agir**.',
      'Apoiar esse percurso reduz riscos de **isolamento, autoanulação** e submissão a relações que não respeitam a singularidade. O convite final é que famílias, educadores e profissionais acolham **não só o desempenho**, mas a **complexidade emocional e espiritual**.',
    ],
    questoes: Q['c10-u15'],
  },
  {
    id: 'c10-u16', capitulo: C, bloco: 'c10-b5', tipo: 'conteudo', minutos: 4, paginas: '123',
    titulo: 'Buscar no outro o que falta em si',
    trecho: { de: 'c10-p33', ate: 'c10-p35' },
    texto: [
      'O amor, visto pela psicologia e pela neurociência, mobiliza sistemas ligados ao **apego, à empatia e à recompensa**. Para superdotados, segundo os autores, ele é antes de tudo **integração interior**, e só depois partilha.',
      'Da clínica: a dificuldade com a intensidade e as crises existenciais leva muitos a **buscar no outro a validação** que ainda não encontraram em si. Isso tende ao **sofrimento**, porque relações feitas para **completar um vazio** costumam ser frágeis.',
      'A alternativa é o **amor que nasce da individuação**: integrar consciente e inconsciente, razão e emoção, **luzes e sombras**. Só depois disso a **reciprocidade verdadeira** é possível.',
    ],
    questoes: Q['c10-u16'],
  },
  {
    id: 'c10-u17', capitulo: C, bloco: 'c10-b5', tipo: 'conteudo', minutos: 4, paginas: '123–124',
    titulo: 'A forma latente no mármore',
    trecho: { de: 'c10-p36', ate: 'c10-p37' },
    texto: [
      'O amor aparece como **recurso de autorregulação** e de expansão da identidade: transforma vulnerabilidade em potência e dá um **eixo de pertencimento**.',
      'Saúde emocional **não se resume à cognição brilhante**: depende de se relacionar bem **consigo e com o outro**.',
      'A volta ao **David**: Michelangelo já via a **forma latente** no bloco bruto de mármore. Assim também o amor na vida superdotada é potência já inscrita, a ser **lapidada** pelo amadurecimento, pela consciência de si e pelo reconhecimento da própria vulnerabilidade.',
      'A frase que fecha o capítulo: a reciprocidade **não nasce do desejo de ser completado** pelo outro, mas da maturidade de quem **já se reconhece inteiro**.',
    ],
    questoes: Q['c10-u17'],
  },
  {
    id: 'c10-a4', capitulo: C, bloco: 'c10-b5', tipo: 'aplicacao', minutos: 5, paginas: '121–124',
    titulo: 'Aplicação: inteiro antes de a dois',
    texto: [
      'Situação: um jovem da família acha que só vai "se sentir bem" quando encontrar alguém que o entenda por completo. Ele termina relações rapidamente porque ninguém atinge o ideal, e se sente vazio entre uma e outra.',
      'Use o bloco: como a **exigência de inteireza** e o **perfeccionismo** aparecem na cena? O que os autores dizem sobre **buscar no outro a validação** que falta em si?',
      'Que apoio a família poderia oferecer ao **encontro consigo mesmo** (interesses próprios, autoconhecimento, eventualmente psicoterapia)?',
    ],
    questoes: Q['c10-a4'],
    reflexao: 'O que, na vida de cada pessoa da sua casa, alimenta o "reconhecer-se inteiro" independentemente de ter alguém?',
  },
];
