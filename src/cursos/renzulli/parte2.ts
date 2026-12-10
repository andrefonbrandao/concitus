// Curso Renzulli — Parte 2 (Fase 2 do artigo): o Modelo Triádico de Enriquecimento.
// Tipos I e II: o artigo da PUCRS só os cita; a definição vem de Renzulli e Reis (2010), em inglês.
import { q, type Unidade } from '../../conteudo/tipos';

const P = 2;
const A = 'artigo';
const S = 'sem2010';
const ADAPT = 'Atenção: Renzulli escreve para escolas e não dá recomendações a famílias nestes textos. A transposição para casa é uma adaptação, não está nas fontes.';

export const parte2: Unidade[] = [
  // ───────── Bloco 4 — Por que uma Tríade
  {
    id: 'r2-u01', capitulo: P, bloco: 'r2-b1', tipo: 'conteudo', minutos: 4, paginas: '92–94',
    titulo: 'O que Renzulli criticava',
    leituraExterna: { fonte: A, paginas: '93–94', paginaInicial: 93, recorte: 'Da origem do modelo (p. 93) até a crítica à aceleração de conteúdo (p. 94).', minutos: 4 },
    texto: [
      'Nos anos 1960 e 1970, a educação de superdotados nos EUA buscava uma identidade, e o lema era a **"diferenciação qualitativa"**. Havia duas práticas dominantes, e Renzulli criticou as duas:',
      '- **Atividades orientadas para o processo** (kits, jogos, quebra-cabeças, exercícios de pensamento baseados em Bloom e Guilford): para ele, deveriam ser oferecidas **a todos os alunos**, porque ajudam qualquer um a pensar melhor. Além disso, eram ensinadas com a **mesma pedagogia** da escola comum, ou seja, não eram qualitativamente diferentes.',
      '- **Aceleração de conteúdo** (material acima da série, problemas "com asterisco"): útil para a superdotação **acadêmica**, mas é uma diferenciação **quantitativa** (mais e mais rápido), não qualitativa.',
      'A pergunta que gerou a Tríade: o que seria, então, uma experiência **realmente diferente**? A resposta foi aproximar a aprendizagem do **modo de trabalhar de pessoas criativas e produtivas**.',
    ],
    questoes: [
      q('r2-u01-q1', 'Por que Renzulli dizia que as atividades de processo não eram próprias só para superdotados?',
        ['Porque eram fáceis demais', 'Porque ajudam qualquer aluno a pensar melhor e eram ensinadas com a mesma pedagogia da escola comum', 'Porque custavam caro', 'Porque os pais não gostavam'], 1,
        'Valem para todos e não trazem uma diferença de qualidade.'),
      q('r2-u01-q2', 'Como Renzulli classifica a aceleração de conteúdo?',
        ['Como diferenciação qualitativa', 'Como diferenciação quantitativa, útil para a superdotação acadêmica', 'Como inútil', 'Como prejudicial'], 1,
        'É mais conteúdo, mais rápido; não muda a natureza da experiência.'),
    ],
  },
  {
    id: 'r2-u02', capitulo: P, bloco: 'r2-b1', tipo: 'conteudo', minutos: 4, paginas: 'SEM, p. 5–6',
    titulo: 'Tipo I: experiências exploratórias gerais',
    leituraExterna: { fonte: S, paginas: '5–6', paginaInicial: 5, recorte: 'Seção sobre "Type I Enrichment" (em inglês), até o início do Tipo II.', minutos: 3 },
    texto: [
      'O artigo da PUCRS só cita os Tipos I e II; a definição está num texto de **Renzulli e Reis (2010)**, em inglês.',
      'O **Tipo I** (no artigo traduzido, "Experiências Exploratórias Gerais") serve para **expor** a criança a uma variedade de **áreas, temas, profissões, passatempos, pessoas, lugares e eventos** que normalmente não estão no currículo.',
      'Exemplos dados pelos autores: **palestrantes convidados**, minicursos, **demonstrações**, apresentações, recursos da internet, **filmes e vídeos**.',
      'O objetivo principal é **despertar interesses novos**. Quem se interessar segue para o Tipo II ou para o Tipo III.',
      'Na escola, uma equipe de **pais, professores e alunos** organiza essas atividades. No modelo atual, elas são oferecidas a **todos** os alunos.',
    ],
    questoes: [
      q('r2-u02-q1', 'Qual é o objetivo principal do Enriquecimento Tipo I?',
        ['Treinar habilidades de pesquisa', 'Expor a criança a áreas, pessoas e lugares novos para despertar interesses', 'Produzir um produto para um público', 'Acelerar o conteúdo'], 1,
        'O Tipo I é exposição; serve para acender interesses.'),
      q('r2-u02-q2', 'Qual destes é um exemplo de Tipo I dado pelos autores?',
        ['Escrever um livro de receitas para publicar', 'Assistir à palestra de um convidado que fala da própria profissão', 'Fazer uma prova avançada', 'Compactar o currículo'], 1,
        'Palestrantes, demonstrações e vídeos são típicos do Tipo I.'),
    ],
  },
  {
    id: 'r2-u03', capitulo: P, bloco: 'r2-b1', tipo: 'conteudo', minutos: 4, paginas: 'SEM, p. 6',
    titulo: 'Tipo II: aprender a fazer',
    leituraExterna: { fonte: S, paginas: '6', paginaInicial: 6, recorte: 'Seção sobre "Type II Enrichment" (em inglês).', minutos: 2 },
    texto: [
      'O **Tipo II** (no artigo traduzido, "Atividades de Treinamento em Grupo") oferece **materiais e métodos** para desenvolver **processos de pensamento e de sentimento**.',
      'As quatro famílias de habilidades:',
      '- **pensamento criativo, resolução de problemas, pensamento crítico e processos afetivos**;',
      '- **aprender a aprender** (como estudar, como se organizar);',
      '- **uso de fontes de referência avançadas**;',
      '- **comunicação** escrita, oral e visual.',
      'Há duas formas: a **geral**, planejada para grupos; e a **específica**, que não dá para planejar antes, porque nasce do interesse que a própria criança escolheu.',
      'Exemplo dos autores: uma criança que se encanta por **botânica** depois de um Tipo I passa a ler material avançado e a **planejar experimentos com plantas**.',
    ],
    questoes: [
      q('r2-u03-q1', 'Qual destas NÃO é uma das famílias de habilidades do Tipo II?',
        ['Aprender a aprender', 'Comunicação escrita, oral e visual', 'Memorização de tabuadas', 'Uso de fontes de referência avançadas'], 2,
        'O Tipo II trabalha pensamento, aprender a aprender, pesquisa e comunicação.'),
      q('r2-u03-q2', 'O que diferencia o Tipo II específico do geral?',
        ['É mais curto', 'Não dá para planejar antes: nasce do interesse escolhido pela criança', 'É só para adultos', 'Acontece fora da escola'], 1,
        'O específico segue o interesse que surgiu.'),
    ],
  },
  {
    id: 'r2-u04', capitulo: P, bloco: 'r2-b1', tipo: 'conteudo', minutos: 5, paginas: '94–95; SEM, p. 6',
    titulo: 'Tipo III: investigar problemas reais',
    leituraExterna: { fonte: A, paginas: '94–95', paginaInicial: 94, recorte: 'Do parágrafo que apresenta o Tipo III (p. 94) até a relação com os Três Anéis (p. 95).', minutos: 3 },
    texto: [
      'O **Tipo III** são **investigações individuais ou em pequenos grupos de problemas reais**. É o coração do modelo e o caminho para a superdotação **produtivo-criativa**.',
      'A criança escolhe um tema e assume o papel de **investigadora em primeira mão**: aprofunda o conteúdo e usa **métodos de quem trabalha na área**, para chegar a um **produto autêntico** voltado a um **público real**.',
      'Renzulli reconhece que conteúdo avançado é necessário: **"não se pode ser criativo com um cérebro vazio"**. Mas é preciso ir além de adquirir conhecimento.',
      'O Tipo III deriva diretamente dos **Três Anéis**: a ideia é que a experiência se pareça com o modo de operar de pessoas criativas e produtivas.',
      'Exemplo de Renzulli e Reis (2010): **Gretchen**, do 5º ano, pesquisou as receitas citadas nos livros de Louisa May Alcott, testou-as e **publicou um livro de receitas**, contratado por uma editora.',
      'Além do produto, o Tipo III desenvolve **planejamento, organização, gestão do tempo, decisão, autoavaliação e autoconfiança**.',
    ],
    questoes: [
      q('r2-u04-q1', 'O que define o Enriquecimento Tipo III?',
        ['Palestras sobre profissões', 'Investigação individual ou em pequeno grupo de um problema real, com produto para um público', 'Exercícios de memória', 'Provas avançadas'], 1,
        'Problema real, método autêntico e produto com público.'),
      q('r2-u04-q2', 'O que a frase "não se pode ser criativo com um cérebro vazio" quer dizer no texto?',
        ['Que conteúdo não importa', 'Que conteúdo avançado é necessário, embora não suficiente', 'Que só os acadêmicos são criativos', 'Que a criatividade é inata'], 1,
        'Conhecimento é base; o Tipo III vai além dele.'),
    ],
  },
  {
    id: 'r2-a1', capitulo: P, bloco: 'r2-b1', tipo: 'aplicacao', minutos: 7, paginas: '93–95; SEM 5–6',
    titulo: 'Aplicação: a Tríade num interesse de casa',
    texto: [
      ADAPT,
      'Situação: uma criança da família ficou fascinada por dinossauros depois de um documentário.',
      'Um caminho pela Tríade, adaptado à casa:',
      '- **Tipo I**: ampliar a exposição (um museu, um paleontólogo em vídeo falando do próprio trabalho, um livro diferente do habitual);',
      '- **Tipo II**: ensinar a fazer (como procurar uma informação confiável, como registrar observações, como desenhar um esqueleto em escala);',
      '- **Tipo III**, se o interesse persistir: um produto com público real (uma pequena exposição para a família, um vídeo explicativo para a turma, um guia ilustrado para o primo mais novo).',
      'Use o bloco: em que momento faz sentido propor o Tipo III, e em que momento seria forçar?',
    ],
    questoes: [
      q('r2-a1-q1', 'Na lógica da Tríade, quando propor um projeto do Tipo III?',
        ['Logo depois do documentário, para aproveitar o entusiasmo', 'Quando o interesse persistir e a criança quiser ir mais fundo; os tipos I e II preparam o terreno', 'Nunca em casa', 'Só se a escola pedir'], 1,
        'O Tipo I desperta, o II prepara, e o III vem do interesse que se mantém.'),
    ],
    reflexao: 'Escolha um interesse real de uma criança da família e escreva uma ideia de Tipo I, uma de Tipo II e uma de possível Tipo III.',
  },

  // ───────── Bloco 5 — Como aprender no Tipo III
  {
    id: 'r2-u05', capitulo: P, bloco: 'r2-b2', tipo: 'conteudo', minutos: 5, paginas: '95–99',
    titulo: 'Aprendizagem dedutiva × indutiva',
    leituraExterna: { fonte: A, paginas: '95–99', paginaInicial: 95, recorte: 'Seções "Dois modelos de teoria da aprendizagem" e "Diferenciação qualitativa", incluindo a Figura 1.', minutos: 6 },
    texto: [
      'Renzulli contrapõe dois modelos de aprendizagem:',
      '- **Dedutivo**: lições predeterminadas, roteiro fixo até a "resposta certa", objetivos definidos antes. Supõe que o que se aprende hoje **servirá no futuro**.',
      '- **Indutivo**: o tipo de aprendizagem que acontece num **laboratório, escritório ou estúdio**. A meta é um **produto ou serviço**, a avaliação depende da **qualidade do produto** e o **tempo é ditado pela tarefa**.',
      'Na comparação da Figura 1:',
      '- **professor**: no dedutivo, controla; no indutivo, é **treinador, patrocinador e buscador de recursos**;',
      '- **currículo**: do livro-texto × dos **interesses** do aluno;',
      '- **organização**: horários fixos e turmas por idade × tempo da tarefa e grupos por **interesse**;',
      '- **aluno**: consumidor × **produtor de conhecimento**.',
      'Ponto importante: Renzulli **não condena** o dedutivo, que continua necessário (exercícios têm valor para habilidades básicas). Ele defende o **equilíbrio** entre os dois.',
    ],
    questoes: [
      q('r2-u05-q1', 'No modelo indutivo, qual é o papel do adulto?',
        ['Controlar cada passo', 'Treinador, patrocinador e buscador de recursos', 'Aplicar provas', 'Nenhum'], 1,
        'O adulto apoia e busca recursos; quem conduz o produto é a criança.'),
      q('r2-u05-q2', 'Qual é a posição de Renzulli sobre a aprendizagem dedutiva?',
        ['Deve ser abolida', 'Continua necessária; o ideal é equilibrar dedutivo e indutivo', 'É a única válida', 'Só serve para superdotados'], 1,
        'Ele defende equilíbrio, não substituição.'),
    ],
  },
  {
    id: 'r2-u06', capitulo: P, bloco: 'r2-b2', tipo: 'conteudo', minutos: 5, paginas: '99–101',
    titulo: 'As cinco características do Tipo III',
    leituraExterna: { fonte: A, paginas: '99–101', paginaInicial: 99, recorte: 'Seção "Características-chave subjacentes ao Enriquecimento do Tipo III".', minutos: 5 },
    texto: [
      'Renzulli lista **cinco características** que sustentam o Tipo III:',
      '- **O aprendiz único**: levar em conta **capacidades, interesses e estilos** (de aprendizagem, de ambiente, de pensamento e de expressão) de cada um.',
      '- **O papel do prazer**: aprende-se melhor quando há **prazer**; a experiência deve buscar prazer **e** crescimento.',
      '- **Personalização**: aprender é mais significativo em torno de um **problema real e atual**, **escolhido** pela própria pessoa.',
      '- **Métodos autênticos**: usar os métodos de **quem trabalha de verdade** na área; o adulto ajuda a achar esses recursos, às vezes com especialistas.',
      '- **Foco em produtos e serviços**: pessoas criativas buscam **impacto num público**. O produto é a "**linha de montagem da mente**", onde tudo o que se aprendeu se junta.',
      'A meta final: trocar **dependência e aprendizagem passiva** por **independência e aprendizagem engajada**.',
    ],
    questoes: [
      q('r2-u06-q1', 'Qual destas NÃO é uma das cinco características do Tipo III?',
        ['O papel do prazer', 'Personalização da aprendizagem', 'Competição entre os alunos', 'Foco em produtos e serviços'], 2,
        'As cinco são: aprendiz único, prazer, personalização, métodos autênticos e foco em produtos.'),
      q('r2-u06-q2', 'Por que o produto é chamado de "linha de montagem da mente"?',
        ['Porque é feito em série', 'Porque é onde todo o aprendizado se integra', 'Porque é mecânico', 'Porque é avaliado por nota'], 1,
        'O produto junta conteúdo, método e criatividade.'),
      q('r2-u06-q3', 'Segundo a característica da personalização, o problema do projeto deve ser:',
        ['Escolhido pelo adulto', 'Real, atual e escolhido pela própria criança', 'Tirado do livro-texto', 'Igual para todos'], 1,
        'A escolha pela própria pessoa dá sentido à aprendizagem.'),
    ],
  },
  {
    id: 'r2-u07', capitulo: P, bloco: 'r2-b2', tipo: 'conteudo', minutos: 5, paginas: '101–104',
    titulo: 'Afeto, projetos reais e os tipos que se puxam',
    leituraExterna: { fonte: A, paginas: '101–104', paginaInicial: 101, recorte: 'Seção "Fase 2: Minhas desculpas…", da parte sobre desenvolvimento socioemocional até a interação entre os tipos (p. 104).', minutos: 5 },
    texto: [
      'Na segunda "desculpa", Renzulli admite que não deu atenção ao **desenvolvimento afetivo e social** no artigo original. Mas defende que atividades afetivas "**enlatadas**" rendem menos que **experiências reais**, e que o **Tipo III é o meio mais forte** para promover desenvolvimento social e emocional.',
      'Exemplos de projetos de alunos:',
      '- estudantes que criaram uma **biblioteca de histórias em letra ampliada** para um colega com baixa visão;',
      '- um menino do 5º ano que fez um **programa de computador** sobre prisões de motoristas alcoolizados, o que levou a mais policiamento e menos acidentes;',
      '- crianças que estudaram **compostagem**, fizeram manuais e campanhas e conseguiram uma composteira para a escola.',
      'Outro alerta: as pessoas olham cada tipo **isolado** e esquecem as **setas** entre eles. Para Renzulli, **cada tipo de enriquecimento deve servir de alavanca para os outros**.',
    ],
    questoes: [
      q('r2-u07-q1', 'O que Renzulli diz sobre atividades afetivas "enlatadas"?',
        ['Que são as melhores', 'Que rendem menos que experiências reais; o Tipo III é o meio mais forte para o desenvolvimento socioemocional', 'Que devem substituir o Tipo III', 'Que não existem'], 1,
        'Projetos reais, com sentido para a criança, desenvolvem o lado social e emocional.'),
      q('r2-u07-q2', 'Qual é o erro comum na aplicação da Tríade apontado pelo autor?',
        ['Usar só o Tipo III', 'Tratar cada tipo isolado, esquecendo que cada um deve alavancar os outros', 'Fazer projetos com público', 'Envolver os pais'], 1,
        'As setas entre os tipos são parte essencial do modelo.'),
    ],
  },
  {
    id: 'r2-a2', capitulo: P, bloco: 'r2-b2', tipo: 'aplicacao', minutos: 7, paginas: '95–104',
    titulo: 'Aplicação: o adulto como treinador, não como professor',
    texto: [
      ADAPT,
      'Situação: uma criança da família quer fazer um "jornal da família". O impulso do adulto é corrigir os textos, definir as seções e marcar prazo.',
      'Use o bloco: no modelo indutivo, o adulto é **treinador, patrocinador e buscador de recursos**. Pense em como cada uma das cinco características do Tipo III (aprendiz único, prazer, personalização, métodos autênticos, produto com público) apareceria nesse jornal.',
      'Um exemplo de métodos autênticos: mostrar como um jornalista de verdade faz uma entrevista, em vez de explicar "como se escreve uma notícia".',
    ],
    questoes: [
      q('r2-a2-q1', 'Qual atitude do adulto é mais coerente com o Tipo III?',
        ['Definir as seções e corrigir cada texto', 'Deixar a criança escolher o rumo, oferecer recursos e métodos reais e ajudar a encontrar um público para o jornal', 'Proibir o projeto até as notas melhorarem', 'Transformar o jornal em tarefa obrigatória'], 1,
        'Treinador e patrocinador: a escolha e o produto são da criança.'),
    ],
    reflexao: 'Em que projeto de uma criança da família você costuma assumir o papel de "professor"? Como seria assumir o de "treinador"?',
  },
];
