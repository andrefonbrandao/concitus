// Capítulo 2 — O Cisne Negro de Ievguênia (pp. 53–55).
// Texto em paráfrase, fiel ao livro, para estudo pessoal.
// Não mude os ids das questões depois de publicados: a revisão espaçada depende deles.
import { q, type Bloco, type Unidade } from '../../conteudo/tipos';

const C = 2;

export const blocosCap02: Bloco[] = [{ id: 'cn2-b1', capitulo: C, titulo: 'Uma fábula sobre o sucesso' }];

export const unidadesCap02: Unidade[] = [
  {
    id: 'cn2-u01', capitulo: C, bloco: 'cn2-b1', tipo: 'conteudo', minutos: 4, paginas: '53–54',
    titulo: 'Ievguênia, a autora que não cabia em prateleira',
    trecho: { de: 'c2-p01', ate: 'c2-p06' },
    texto: [
      'O capítulo 2 é uma **fábula curta**. Ievguênia Krásnova é uma neurocientista, interessada em filosofia, que decide escrever suas ideias em forma literária: mistura teoria, história e autobiografia, recusa os clichês da não ficção e mantém os diálogos na língua original, com "legendas".',
      'Os editores ficam **confusos**. Ela não sabe responder às perguntas de praxe:',
      '- "é ficção ou não ficção?";',
      '- "para quem este livro foi escrito?".',
      'Ouve conselhos padronizados ("conheça seu público", "amadores escrevem para si, profissionais para os outros", "as livrarias precisam saber em que prateleira pôr o livro"). Um editor prevê que o livro venderia **dez exemplares**, a maioria para parentes e ex-maridos.',
      'Repare que as regras do mercado editorial são apresentadas como **experiência acumulada**, e funcionam como filtro contra o que é novo.',
    ],
    questoes: [
      q('cn2-u01-q1', 'Por que os editores rejeitavam o livro de Ievguênia?',
        ['Porque o texto tinha muitos erros', 'Porque o livro não se encaixava nas categorias e perguntas de praxe do mercado (gênero, público, prateleira)', 'Porque ela exigia um adiantamento alto', 'Porque o tema já estava esgotado'], 1,
        'O problema era de classificação: o livro não cabia nas categorias existentes.'),
      q('cn2-u01-q2', 'Que papel têm os conselhos editoriais padronizados na fábula?',
        ['Ajudam Ievguênia a melhorar o livro', 'Funcionam como regras da "experiência" que filtram o que é novo', 'Mostram que os editores estavam certos', 'São ignorados por todos os outros autores'], 1,
        'As regras tiradas do sucesso passado tendem a barrar o que não se parece com ele.'),
    ],
  },
  {
    id: 'cn2-u02', capitulo: C, bloco: 'cn2-b1', tipo: 'conteudo', minutos: 4, paginas: '54',
    titulo: 'A oficina de escrita e a pequena editora',
    trecho: { de: 'c2-p07', ate: 'c2-p08' },
    texto: [
      'Antes, Ievguênia frequentara uma famosa **oficina de escrita criativa** e saíra nauseada. "Escrever bem" significava obedecer a **regras arbitrárias** que viram dogma, reforçadas pelo que se chama de **"experiência"**.',
      'Os colegas tentavam imitar o que já tinha feito sucesso, como contos de edições passadas da *New Yorker*, sem perceber que **a maior parte das coisas novas, por definição, não pode ter como modelo o que já foi publicado**. O instrutor a declarou um caso perdido.',
      'Ela então pôs o livro inteiro na **internet**. Um pequeno editor desconhecido, de **óculos cor-de-rosa**, gostou e aceitou publicar o texto **sem alterações**, pagando bem menos que o padrão. **Ele tinha pouco a perder**; ela, nenhuma alternativa.',
    ],
    questoes: [
      q('cn2-u02-q1', 'Qual é a crítica central à oficina de escrita criativa?',
        ['Que cobrava caro demais', 'Que ensinava a imitar sucessos passados, quando o novo, por definição, não pode ter o passado como modelo', 'Que os instrutores não eram escritores publicados', 'Que valorizava demais a originalidade'], 1,
        'A imitação do que já deu certo é incompatível com a novidade.'),
      q('cn2-u02-q2', 'Por que o pequeno editor aceitou publicar o livro sem alterações?',
        ['Porque tinha certeza de que seria um sucesso', 'Porque tinha pouco a perder, pagando a ela menos que o padrão', 'Porque era parente de Ievguênia', 'Porque um crítico famoso recomendou'], 1,
        'Uma aposta barata, com perda limitada e ganho potencialmente grande.'),
    ],
  },
  {
    id: 'cn2-u03', capitulo: C, bloco: 'cn2-b1', tipo: 'conteudo', minutos: 4, paginas: '55',
    titulo: 'O sucesso e a reinterpretação',
    trecho: { de: 'c2-p09', ate: 'c2-p12' },
    texto: [
      'Em cinco anos, o livro vira um dos **grandes e estranhos sucessos** da literatura: milhões de exemplares, quarenta idiomas, aclamação crítica. A editora minúscula vira grande corporação.',
      'O mais importante é o que muda **depois**:',
      '- os adjetivos: de "egomaníaca, teimosa e intratável" para **"perseverante, resoluta e de independência feroz"**;',
      '- as regras do mercado: os editores passam a ter **novas teorias** que justificam o que antes rejeitavam;',
      '- a academia: discute as pistas da **"inevitabilidade"** do novo estilo, e alguém vai achar precursores (Kundera, Bateson) que **ela nunca leu**;',
      '- os editores que a recusaram dizem que **teriam visto o mérito** de imediato.',
      'A frase que resume: **depois do fato, o talento dela era bastante óbvio**. E o capítulo fecha: **o livro de Ievguênia é um Cisne Negro**.',
    ],
    questoes: [
      q('cn2-u03-q1', 'Que fenômeno do capítulo 1 reaparece na reação ao sucesso de Ievguênia?',
        ['A cegueira de duração', 'A distorção retrospectiva: depois do fato, o sucesso parece inevitável e o talento, óbvio', 'O pensamento estático sobre a natalidade', 'A sinalização barata'], 1,
        'Mudam os adjetivos, surgem teorias e precursores: tudo construído depois do resultado.'),
      q('cn2-u03-q2', 'O que a busca de "precursores" como Kundera e Bateson ilustra?',
        ['Que Ievguênia copiou esses autores', 'A tendência de criar, depois do fato, uma linha causal que explique o sucesso, mesmo sem ligação real', 'Que a crítica literária é sempre correta', 'Que todo sucesso tem origem em autores clássicos'], 1,
        'Ela nunca leu Kundera nem ouviu falar de Bateson; a genealogia é fabricada a posteriori.'),
    ],
  },
  {
    id: 'cn2-a1', capitulo: C, bloco: 'cn2-b1', tipo: 'aplicacao', minutos: 6, paginas: '53–56',
    titulo: 'Aplicação: o "não cabe na prateleira"',
    texto: [
      'Situação: alguém apresenta uma proposta que não se encaixa em nenhum formato conhecido (um projeto, um trabalho de aluno, uma ideia de negócio). A reação imediata é pedir que ela "se enquadre".',
      'Use o capítulo: as regras da "experiência" vêm do sucesso passado e tendem a **barrar o novo**. E, se a proposta der certo, todos dirão depois que era **óbvio**.',
      'Repare também na aposta do editor de óculos cor-de-rosa: **perda pequena e limitada, ganho potencialmente enorme**.',
    ],
    questoes: [
      q('cn2-a1-q1', 'Diante de uma proposta original que não se encaixa nos formatos usuais, qual postura o capítulo favorece?',
        ['Rejeitá-la até que se enquadre num gênero conhecido', 'Considerar pequenas apostas de custo limitado, em vez de julgá-la só pelas regras tiradas de sucessos passados', 'Aceitá-la sem qualquer avaliação', 'Esperar que outros a aprovem primeiro'], 1,
        'A estratégia do pequeno editor: arriscar pouco onde o ganho possível é grande.'),
    ],
    reflexao: 'Lembre um caso em que você julgou algo novo pelas regras do que já tinha funcionado. Hoje, como avalia esse julgamento?',
  },
];
