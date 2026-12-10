// Curso Renzulli — Parte 1 (Fase 1 do artigo): por que identificar, os dois tipos de superdotação,
// os três anéis em detalhe e a identificação pela ação (Portas Giratórias).
// Fonte: Renzulli (2004), Educação (PUCRS), p. 75–131. Paráfrase fiel; leitura no original publicado.
import { q, type Unidade } from '../../conteudo/tipos';

const P = 1;
const A = 'artigo';
const ADAPT = 'Atenção: Renzulli escreve para escolas e não dá recomendações a famílias neste artigo. A transposição para casa é uma adaptação, não está no texto.';

export const parte1: Unidade[] = [
  // ───────── Bloco 1 — Por que identificar
  {
    id: 'r1-u01', capitulo: P, bloco: 'r1-b1', tipo: 'conteudo', minutos: 4, paginas: '79–80',
    titulo: 'O ponto de partida: o QI como régua',
    leituraExterna: { fonte: A, paginas: '79–80', paginaInicial: 79, recorte: 'Do início da seção "O caminho menos percorrido…" até o fim da p. 80.', minutos: 4 },
    texto: [
      'O artigo é a retrospectiva do próprio Renzulli sobre 25 anos de trabalho, em três fases: a **Concepção dos Três Anéis**, o **Modelo Triádico de Enriquecimento** e o **Modelo de Enriquecimento para Toda a Escola** (feito com Sally Reis).',
      'O contexto da Fase 1 (fim dos anos 1960 e início dos 1970): as normas estaduais nos EUA seguiam **Terman** e tratavam a inteligência medida por teste como sinônimo de superdotação.',
      'A grande discussão era **onde pôr a linha de corte**: o **1%** superior (critério de Terman) ou os **3% a 5%** superiores.',
      'Os programas típicos eram classes especiais, salas de recursos, aceleração de conteúdo e atividades de enriquecimento soltas umas das outras.',
      'Renzulli conta que suas ideias foram recebidas com muita resistência: houve quem as chamasse de "doença nacional" e diretores que o proibiram de atuar em seus estados. Ainda assim, o artigo dos Três Anéis tornou-se o mais citado da área.',
    ],
    questoes: [
      q('r1-u01-q1', 'No contexto descrito por Renzulli, qual era o grande debate sobre a identificação?',
        ['Se a criatividade deveria ser medida', 'Onde pôr a linha de corte do QI: 1% ou 3% a 5% superiores', 'Se os pais deveriam participar', 'Se a superdotação era genética'], 1,
        'A identificação dependia do QI, e a discussão era sobre o ponto de corte: o 1% de Terman ou 3% a 5%.'),
      q('r1-u01-q2', 'Quais são as três fases do trabalho de Renzulli que o artigo percorre?',
        ['Três Anéis, Modelo Triádico de Enriquecimento e Modelo de Enriquecimento para Toda a Escola', 'QI, criatividade e liderança', 'Identificação, aceleração e avaliação', 'Inteligências múltiplas, teoria triárquica e inteligência emocional'], 0,
        'São os três modelos que dão a estrutura do artigo.'),
    ],
  },
  {
    id: 'r1-u02', capitulo: P, bloco: 'r1-b1', tipo: 'conteudo', minutos: 4, paginas: '81–82',
    titulo: 'A pergunta do "porquê"',
    leituraExterna: { fonte: A, paginas: '81–82', paginaInicial: 81, recorte: 'Seção "A questão do porquê", até o início de "Dois tipos de superdotação".', minutos: 3 },
    texto: [
      'Para Renzulli, antes de perguntar **quem** é superdotado e **como** atendê-lo, é preciso responder **por que** oferecer atendimento especial. O "porquê" vem primeiro.',
      'A literatura apontava duas finalidades:',
      '- dar à pessoa **mais crescimento cognitivo e autorrealização**;',
      '- **ampliar a reserva social** de pessoas que **produzem** conhecimento e arte, e não só consomem informação (o chamado "argumento da cura do câncer", útil para conseguir apoio político e financeiro).',
      'As duas finalidades **se apoiam mutuamente**. Por isso, conclui, o atendimento deve visar **aumentar o número de adultos criativos e produtivos**.',
      'Para você, a pergunta do "porquê" também vale em casa: estimular para quê? Para a criança se realizar e para que o que ela sabe vire algo que ela produz.',
    ],
    questoes: [
      q('r1-u02-q1', 'Segundo Renzulli, qual pergunta deve vir antes de "quem" e "como"?',
        ['Quanto custa', 'Por que oferecer atendimento especial', 'Em que idade identificar', 'Qual teste usar'], 1,
        'O "porquê" orienta o "quem" e o "como".'),
      q('r1-u02-q2', 'O que é o "argumento da cura do câncer" mencionado no texto?',
        ['Uma pesquisa médica com superdotados', 'A finalidade de ampliar a reserva de pessoas que produzem conhecimento, útil para obter apoio legislativo e financeiro', 'A ideia de que superdotação é doença', 'Um teste de criatividade'], 1,
        'É a justificativa social: formar quem produz conhecimento, o que ajuda a conseguir apoio político.'),
    ],
  },
  {
    id: 'r1-u03', capitulo: P, bloco: 'r1-b1', tipo: 'conteudo', minutos: 4, paginas: '82',
    titulo: 'Superdotação escolar (acadêmica)',
    leituraExterna: { fonte: A, paginas: '82', paginaInicial: 82, recorte: 'Seção "Dois tipos de superdotação", a parte sobre a superdotação escolar/acadêmica.', minutos: 2 },
    texto: [
      'Renzulli distingue **dois tipos** de superdotação. O primeiro é a **escolar ou acadêmica**:',
      '- é o tipo **mais fácil de medir** por testes padronizados, e por isso o mais usado para selecionar alunos;',
      '- tem **alta correlação com as notas** escolares;',
      '- tende a ser **estável** ao longo do tempo;',
      '- existe **em graus**, e pode ser identificada por técnicas padronizadas e informais.',
      'É a criança que aprende rápido o que a escola ensina. No capítulo 1 do seu livro, corresponde ao "consumidor de conhecimento".',
    ],
    questoes: [
      q('r1-u03-q1', 'Qual característica Renzulli atribui à superdotação acadêmica?',
        ['Oscila muito ao longo do tempo', 'Tem alta correlação com notas e tende a ser estável', 'Não pode ser medida por testes', 'Só aparece em adultos'], 1,
        'É a mais mensurável, mais estável e mais ligada às notas.'),
      q('r1-u03-q2', 'Por que a superdotação acadêmica é a mais usada para selecionar alunos?',
        ['Porque é a mais rara', 'Porque é a mais fácil de medir com testes padronizados', 'Porque a lei obriga', 'Porque é a mais criativa'], 1,
        'A facilidade de medir explica seu uso dominante.'),
    ],
  },
  {
    id: 'r1-u04', capitulo: P, bloco: 'r1-b1', tipo: 'conteudo', minutos: 5, paginas: '83–84',
    titulo: 'Superdotação produtivo-criativa',
    leituraExterna: { fonte: A, paginas: '83–84', paginaInicial: 83, recorte: 'Da p. 83 até o trecho da p. 84 sobre o diagrama de três círculos.', minutos: 4 },
    texto: [
      'O segundo tipo é a **superdotação produtivo-criativa**: desenvolver **ideias, produtos, expressões artísticas e conhecimentos originais** feitos para ter **impacto num público**.',
      'Ela floresce em situações de aprendizagem **integradas, indutivas e voltadas a problemas reais**, em que a pessoa deixa de ser consumidora de informação e passa a **investigadora em primeira mão**. É a base do Enriquecimento Tipo III (Parte 2 do curso).',
      'Três traços a guardar:',
      '- é **temporal e situacional**: a capacidade acadêmica tende a se manter, mas **criatividade e comprometimento oscilam**;',
      '- os **"vales"** (períodos sem produção) são normais e até **necessários**, para reflexão e acúmulo de repertório;',
      '- costuma ser **específica de um domínio**: poucos se destacaram em muitas áreas; a maioria brilhou em uma.',
    ],
    questoes: [
      q('r1-u04-q1', 'Como Renzulli trata os períodos em que a pessoa criativa não produz?',
        ['Como sinal de que perdeu o talento', 'Como "vales" normais e necessários para reflexão e acúmulo', 'Como preguiça', 'Como prova de que era só superdotação acadêmica'], 1,
        'Os vales fazem parte do ciclo produtivo-criativo.'),
      q('r1-u04-q2', 'Qual afirmação descreve a superdotação produtivo-criativa?',
        ['É estável e medida por QI', 'É temporal, situacional e costuma ser específica de um domínio', 'Aparece igual em todas as áreas', 'Depende só das notas'], 1,
        'Ela oscila e tende a se concentrar num campo.'),
      q('r1-u04-q3', 'Que tipo de situação de aprendizagem favorece esse tipo de superdotação?',
        ['Aulas expositivas com resposta certa', 'Situações integradas, indutivas e voltadas a problemas reais', 'Provas padronizadas', 'Memorização'], 1,
        'Problemas reais, com a pessoa como investigadora.'),
    ],
  },
  {
    id: 'r1-a1', capitulo: P, bloco: 'r1-b1', tipo: 'aplicacao', minutos: 6, paginas: '81–84',
    titulo: 'Aplicação: qual dos dois tipos aparece aqui?',
    texto: [
      ADAPT,
      'Situação: uma criança da família vai muito bem na escola, mas nunca inventa nada por conta própria. Outra tem notas medianas, mas passa semanas construindo uma maquete de cidade com sistema de iluminação, e depois "some" do assunto por meses.',
      'Use o bloco: qual delas se aproxima da superdotação acadêmica e qual da produtivo-criativa? O "sumiço" da segunda é motivo de preocupação, segundo Renzulli?',
    ],
    questoes: [
      q('r1-a1-q1', 'Qual leitura é fiel a Renzulli?',
        ['Só a primeira pode ser superdotada, porque tem notas altas', 'A primeira lembra a acadêmica; a segunda, a produtivo-criativa, e os períodos sem produção são "vales" esperados', 'A segunda perdeu o talento quando parou', 'Nenhuma, porque falta QI medido'], 1,
        'São os dois tipos, e os vales fazem parte do produtivo-criativo.'),
    ],
    reflexao: 'Na sua família, você reconhece mais o perfil acadêmico ou o produtivo-criativo? Que sinal concreto te faz pensar isso?',
  },

  // ───────── Bloco 2 — Os três anéis em detalhe
  {
    id: 'r1-u05', capitulo: P, bloco: 'r1-b2', tipo: 'conteudo', minutos: 4, paginas: '84–85',
    titulo: '"Possuem ou podem desenvolver"',
    leituraExterna: { fonte: A, paginas: '84–85', paginaInicial: 84, recorte: 'Do diagrama de três círculos (p. 84) até a definição de 1978 citada na p. 85.', minutos: 3 },
    texto: [
      'O diagrama de **três círculos** (diagrama de Venn) quer mostrar uma **interação dinâmica**, não um **estado fixo**.',
      'Renzulli retoma sua definição de **1978**: crianças superdotadas e talentosas são as que **possuem ou são capazes de desenvolver** esse conjunto de traços e de **aplicá-lo a qualquer área valorizada** do desempenho humano.',
      'Ao citar a definição, ele acrescenta um **grifo** que, diz, "talvez deveria ter estado" no original, e critica quem ignorou o trecho destacado. A intenção, explica, era que os candidatos **não precisassem manifestar os três grupos de traços**, bastando que fossem **capazes de desenvolvê-los**.',
      'Essa é a resposta, do próprio autor, à dúvida que você anotou na unidade "Os anéis não precisam coexistir".',
    ],
    questoes: [
      q('r1-u05-q1', 'Segundo Renzulli, qual era a intenção da definição de 1978 quanto aos três grupos de traços?',
        ['Exigir os três já presentes', 'Que os candidatos não precisassem manifestar os três, bastando ser capazes de desenvolvê-los', 'Que bastasse o QI', 'Que só a criatividade contasse'], 1,
        'A criança não precisa já manifestar os três anéis; basta poder desenvolvê-los.'),
      q('r1-u05-q2', 'O diagrama dos três círculos representa:',
        ['Um estado fixo da pessoa', 'Uma interação dinâmica entre os traços', 'Três testes diferentes', 'Três tipos de escola'], 1,
        'Interação dinâmica, não um rótulo estático.'),
    ],
  },
  {
    id: 'r1-u06', capitulo: P, bloco: 'r1-b2', tipo: 'conteudo', minutos: 5, paginas: '85–86',
    titulo: 'A crítica: o modelo exclui quem rende pouco?',
    leituraExterna: { fonte: A, paginas: '85–86', paginaInicial: 85, recorte: 'Das críticas de Webb et al. (p. 85) até o estudo de Baum, Renzulli e Hébert (p. 86).', minutos: 3 },
    texto: [
      'Vários autores (Webb e colegas, Davis e Rimm, Gallagher, Maker, **Gagné**, VanTassel-Baska) criticaram o modelo por **excluir** alunos com **baixo rendimento** ou **sem criatividade** aparente.',
      'Renzulli responde que essas críticas soam mais **jornalísticas que científicas**: nenhum dos críticos pesquisou alunos ou programas que usassem o modelo.',
      'E cita um estudo (**Baum, Renzulli e Hébert, 1995**) com alunos superdotados de **baixo rendimento**, selecionados pelos Três Anéis: o enriquecimento (Modelo Triádico) foi usado justamente para **reverter** o baixo rendimento, com resultados favoráveis.',
      'Ele também aponta a origem do mal-entendido: o modelo veio de estudos com **adultos criativos**, e muitos supuseram, sem base, que as mesmas exigências valeriam para **crianças**.',
    ],
    questoes: [
      q('r1-u06-q1', 'Qual era a crítica de Webb, Gagné e outros ao modelo?',
        ['Que dependia demais do QI', 'Que excluía alunos com baixo rendimento ou sem criatividade aparente', 'Que era caro', 'Que ignorava a escola'], 1,
        'A crítica era de exclusão dos que rendem pouco.'),
      q('r1-u06-q2', 'Segundo Renzulli, de onde vem o mal-entendido?',
        ['Da tradução do artigo', 'De aplicar a crianças, sem base, traços estudados em adultos criativos', 'Dos testes de QI', 'Da falta de professores'], 1,
        'O modelo veio de adultos; exigir o mesmo de crianças foi um erro de leitura.'),
    ],
  },
  {
    id: 'r1-u07', capitulo: P, bloco: 'r1-b2', tipo: 'conteudo', minutos: 4, paginas: '91–92',
    titulo: 'O fundo pied-de-poule e o anel que faltou',
    leituraExterna: { fonte: A, paginas: '91–92', paginaInicial: 91, recorte: 'Seção "Fase I: Minhas desculpas… eu tinha algumas", até o início da Fase 2.', minutos: 3 },
    texto: [
      'Na figura original, os três anéis ficam sobre um **fundo pied-de-poule** (o padrão de tecido; o livro do seu curso fala em "xadrezinho"). Renzulli conta que antes usava um tabuleiro de xadrez e trocou, porque o pied-de-poule representava melhor a **interação entre personalidade e ambiente**.',
      'Seu "pedido de desculpas" da Fase 1: **não ter investigado** mais a fundo essas influências de **personalidade e ambiente**. Isso poderia ter gerado um **quarto anel**, de **traços afetivos**, ligado às inteligências **inter e intrapessoal** (Gardner) e à **inteligência emocional** (Goleman).',
      'Ele reconhece que o campo lida com um número "quase infinito" de interações e que, por ser pragmático, preferiu cuidar de identificação e de programas práticos.',
      'Para casa, é o ponto mais importante do bloco: o próprio autor admite que **o fundo** (família, vínculos, emoções) pesa muito e foi pouco estudado por ele.',
    ],
    questoes: [
      q('r1-u07-q1', 'Por que Renzulli trocou o tabuleiro de xadrez pelo pied-de-poule?',
        ['Por estética', 'Porque representava melhor a interação entre personalidade e ambiente', 'Porque o editor pediu', 'Porque o xadrez lembrava jogos'], 1,
        'O padrão expressa melhor a mistura de personalidade e ambiente.'),
      q('r1-u07-q2', 'Que "quarto anel" Renzulli diz que poderia ter surgido?',
        ['Um anel de QI', 'Um anel de traços afetivos, ligado às inteligências inter e intrapessoal e à inteligência emocional', 'Um anel de notas escolares', 'Um anel de liderança'], 1,
        'Traços afetivos, que ele admite não ter estudado o suficiente.'),
    ],
  },
  {
    id: 'r1-a2', capitulo: P, bloco: 'r1-b2', tipo: 'aplicacao', minutos: 6, paginas: '84–92',
    titulo: 'Aplicação: "capaz de desenvolver" em casa',
    texto: [
      ADAPT,
      'Situação: uma criança mostra grande facilidade com desenho, mas desiste quando o resultado não sai perfeito e não demonstra persistência. Alguém da família conclui: "sem compromisso com a tarefa, não adianta".',
      'Use o bloco: o que a expressão "capazes de desenvolver" muda nessa conclusão? E o que o "quarto anel" que faltou (traços afetivos) sugere sobre onde a família pode ajudar?',
    ],
    questoes: [
      q('r1-a2-q1', 'Qual leitura é fiel a Renzulli?',
        ['Sem os três anéis já presentes, não há o que fazer', 'O compromisso pode ser desenvolvido; e o lado afetivo (desistir diante da imperfeição) é justamente o terreno que o autor reconhece como decisivo e pouco estudado', 'O desenho não é área valorizada', 'É preciso um teste de QI antes de tudo'], 1,
        'A definição de 1978 fala em traços que se desenvolvem, e o próprio Renzulli aponta a dimensão afetiva como peça que faltou.'),
    ],
    reflexao: 'Pense numa criança da família: qual anel parece "em desenvolvimento" e que pequena oportunidade da semana poderia alimentá-lo?',
  },

  // ───────── Bloco 3 — Identificar pela ação: as Portas Giratórias
  {
    id: 'r1-u08', capitulo: P, bloco: 'r1-b3', tipo: 'conteudo', minutos: 4, paginas: '86–87',
    titulo: 'Informação da situação × informação da ação',
    leituraExterna: { fonte: A, paginas: '86–87', paginaInicial: 86, recorte: 'Seção "Informações da situação e da ação", até antes do parágrafo sobre o Modelo das Portas Giratórias.', minutos: 3 },
    texto: [
      'Renzulli separa duas fontes de informação para identificar:',
      '- **Informação da situação**: o que já se sabe da criança antes, como testes, notas, realizações anteriores e avaliações de professores. É a melhor forma de achar a **superdotação acadêmica** e de formar um **grupo de talentos**.',
      '- **Informação da ação**: as **interações dinâmicas** que acontecem quando a criança **se entusiasma** com um tema, uma ideia ou uma pessoa. São os famosos **"Ahãs!"**.',
      'O "Ahã" é o momento em que algo "acende" e a criança quer ir mais fundo. Para Renzulli, esses momentos são **disparadores** do envolvimento posterior e devem ser **observados e aproveitados**, não só registrados.',
    ],
    questoes: [
      q('r1-u08-q1', 'O que é "informação da ação" para Renzulli?',
        ['As notas e os testes da criança', 'As interações dinâmicas quando a criança se entusiasma com um tema (os "Ahãs")', 'O histórico escolar', 'A opinião dos colegas'], 1,
        'É o entusiasmo observado em ação, que pode disparar um envolvimento maior.'),
      q('r1-u08-q2', 'Para que a informação da situação é mais útil?',
        ['Para identificar a superdotação acadêmica e formar um grupo de talentos', 'Para medir criatividade', 'Para descobrir interesses novos', 'Para nada'], 0,
        'Testes e notas captam bem a superdotação acadêmica.'),
    ],
  },
  {
    id: 'r1-u09', capitulo: P, bloco: 'r1-b3', tipo: 'conteudo', minutos: 4, paginas: '87',
    titulo: 'O Modelo das Portas Giratórias',
    leituraExterna: { fonte: A, paginas: '87', paginaInicial: 87, recorte: 'O parágrafo sobre o Modelo de Identificação das Portas Giratórias (RDIM), até o fim da p. 87.', minutos: 2 },
    texto: [
      'O **Modelo de Identificação das Portas Giratórias** (RDIM, 1981), criado com Sally Reis e Linda Smith, funciona assim:',
      '- forma-se um **grupo de talentos** com alunos de habilidade acima da média (pela informação da situação);',
      '- esse grupo recebe **experiências gerais de enriquecimento** (os Tipos I e II da Tríade);',
      '- as **reações** dos alunos a essas experiências mostram **quem** deve avançar para projetos aprofundados (**Tipo III**) e **em que área**;',
      '- professores da sala regular aprendem a enviar uma **"Mensagem de Informações da Ação"** quando um aluno reage fortemente a algo.',
      'A "porta" gira: entra-se num projeto quando o interesse aparece e sai-se quando ele se esgota. A identificação deixa de ser um rótulo permanente e passa a ser um **movimento**.',
    ],
    questoes: [
      q('r1-u09-q1', 'No modelo, o que decide quem avança para o Tipo III?',
        ['A posição no ranking de QI', 'As reações dos alunos às experiências de enriquecimento', 'A idade', 'O pedido dos pais'], 1,
        'A resposta da criança às experiências gerais indica quem avança e em que área.'),
      q('r1-u09-q2', 'O que é a "Mensagem de Informações da Ação"?',
        ['Um boletim', 'O encaminhamento feito pelo professor quando um aluno reage fortemente a algo', 'Um teste', 'Uma carta aos pais'], 1,
        'É o aviso de um "Ahã!" observado em sala.'),
    ],
  },
  {
    id: 'r1-u10', capitulo: P, bloco: 'r1-b3', tipo: 'conteudo', minutos: 5, paginas: '88–90',
    titulo: 'O que a pesquisa mostrou',
    leituraExterna: { fonte: A, paginas: '88–90', paginaInicial: 88, recorte: 'Da pesquisa com 1.162 alunos (p. 88) até as três conclusões (p. 90).', minutos: 5 },
    texto: [
      'O estudo de **Reis e Renzulli (1982)**: **1.162 alunos** da 1ª à 6ª série, em onze distritos escolares.',
      '- **Grupo A**: alunos nos **5% superiores** em testes de inteligência e rendimento.',
      '- **Grupo B**: alunos **10 a 15 pontos percentuais abaixo** desse corte, ou com avaliações altas dos professores.',
      'Os dois grupos participaram das mesmas atividades **sem saber** a que grupo pertenciam. Resultado: **nenhuma diferença significativa** na **qualidade dos produtos**. Isso justificaria incluir bem mais alunos que os 5% tradicionais.',
      'Outros achados: opiniões positivas de professores, diretores, alunos e **pais**; e (Gubbins) a habilidade acima da média é **necessária, mas não suficiente** para alta produtividade: também contam compromisso, tempo e interesses.',
      'As conclusões: o modelo **atende mais alunos**, reduz o **elitismo** e supera a lógica do "**você tem ou não tem**".',
    ],
    questoes: [
      q('r1-u10-q1', 'O que o estudo com os grupos A e B encontrou?',
        ['O grupo A produziu trabalhos muito melhores', 'Não houve diferença significativa na qualidade dos produtos', 'O grupo B abandonou o programa', 'Os pais rejeitaram o modelo'], 1,
        'A qualidade foi equivalente, o que apoia um grupo de talentos mais amplo.'),
      q('r1-u10-q2', 'Segundo o estudo de Gubbins citado, a habilidade acima da média é:',
        ['Suficiente para alta produtividade', 'Necessária, mas não suficiente', 'Irrelevante', 'Contraproducente'], 1,
        'Compromisso, tempo e interesses também contam.'),
    ],
  },
  {
    id: 'r1-a3', capitulo: P, bloco: 'r1-b3', tipo: 'aplicacao', minutos: 7, paginas: '86–90',
    titulo: 'Aplicação: um caderno de "Ahãs" em casa',
    texto: [
      ADAPT,
      'Ideia de transposição: os pais podem fazer em casa o papel da "Mensagem de Informações da Ação". Durante algumas semanas, anote cada vez que uma criança da família mostrar um "Ahã!": um assunto que a fez perguntar sem parar, um vídeo que ela quis rever, um objeto que desmontou.',
      'Para cada registro: o que despertou o interesse, quanto tempo durou e se ela voltou ao tema sozinha. O padrão que surgir mostra **onde** vale oferecer mais (livros, uma visita, uma pessoa que entenda do assunto).',
      'Use o bloco: por que esse registro diz mais que o boletim, na lógica de Renzulli?',
    ],
    questoes: [
      q('r1-a3-q1', 'Por que o "caderno de Ahãs" combina com o modelo?',
        ['Porque substitui a escola', 'Porque registra informação da ação, que indica onde o interesse pode virar envolvimento, algo que notas e testes não mostram', 'Porque mede QI', 'Porque define se a criança é superdotada'], 1,
        'É a informação da ação, usada para decidir o que oferecer, e não para rotular.'),
    ],
    reflexao: 'Qual foi o último "Ahã!" que você viu numa criança da família? O que aconteceu depois: houve oportunidade de ir mais fundo?',
  },
];
