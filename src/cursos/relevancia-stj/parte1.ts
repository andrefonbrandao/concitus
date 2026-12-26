// Parte 1 — Finalidade do regime, base legal e quem propõe temas.
// Não mude os ids das questões depois de publicados: a revisão espaçada depende deles.
import { q, type Unidade } from '../../conteudo/tipos';

const C = 1;
const B = 'rq1-b1';

export const parte1: Unidade[] = [
  {
    id: 'rq1-u01', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 4, paginas: 'seção 1',
    titulo: 'Filtro ou formação de precedentes?',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 1', recorte: 'O início da seção "O STJ como Corte de Precedentes", sobre a finalidade da relevância.', minutos: 2 },
    texto: [
      'Os autores falam de dentro: **Salomão** preside o STJ, e **Gajardoni** é o secretário judicial da Presidência. O texto é, ao mesmo tempo, balanço e **declaração de política judiciária**.',
      'A tese: diante do volume de processos, não basta ao STJ decidir caso a caso. Ele precisa **orientar a solução de controvérsias semelhantes**, e a relevância da questão de direito federal (**RQF**) é o instrumento para isso.',
      'Há duas maneiras de ver o instituto:',
      '- como **filtro**: serve para barrar recursos sem importância além das partes;',
      '- como **técnica de formação de precedentes**: serve para escolher questões e fixar teses que valham para muitos casos.',
      'Os autores não negam a primeira função, mas põem a segunda no centro. O apoio normativo é o **art. 255-C, parágrafo único, do RISTJ**, que trata o precedente qualificado como a via **preferencial** de apreciação da relevância.',
      '"Preferencial" não quer dizer única. **Complemento (não está no artigo; vem de notícia do Migalhas sobre a ER 55/2026):** o regimento também prevê o julgamento com efeitos **restritos ao caso concreto** (art. 255-AE), que cabe principalmente às Turmas.',
    ],
    questoes: [
      q('rq1-u01-q1', 'Uma Turma reconhece a relevância num recurso e julga o mérito só para as partes, sem fixar tese. À luz do art. 255-C do RISTJ, essa atuação é:',
        ['Inválida, porque toda relevância reconhecida deve gerar tese vinculante', 'Possível, embora o regimento prefira a via do precedente qualificado', 'Possível, desde que a Corte Especial homologue depois o resultado', 'Inválida, porque as Turmas perderam a competência para julgar o mérito'], 1,
        'O precedente qualificado é a técnica preferencial, não exclusiva. O julgamento restrito ao caso concreto continua previsto.'),
      q('rq1-u01-q2', 'Qual enunciado reproduz melhor a posição dos autores?',
        ['A relevância deve reduzir recursos, e a formação de teses é efeito secundário', 'A relevância deve formar precedentes, e por essa via reduzir também a litigiosidade', 'A relevância deve formar precedentes, ainda que o número de recursos aumente', 'A relevância deve reduzir recursos, e por isso convém negar relevância com frequência'], 1,
        'A redução de recursos aparece como consequência esperada da formação de precedentes, e não como finalidade isolada do filtro.'),
    ],
  },
  {
    id: 'rq1-u02', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 5, paginas: 'arts. 2º a 5º da Lei 15.484/2026',
    titulo: 'A base legal que o artigo pressupõe',
    leituraExterna: { fonte: 'lei', paginas: 'Arts. 2º a 5º', recorte: 'O novo art. 1.035-A do CPC e as mudanças nos arts. 927, 988, 1.030, 1.039 e 1.042.', minutos: 6 },
    texto: [
      '**Complemento.** O artigo cita as normas, mas não as explica. Esta unidade vem da própria lei.',
      'A sequência é: **EC 125/2022** (criou o requisito, no art. 105, §§ 2º e 3º, da Constituição), **Lei 15.484/2026** (regulamentou, em vigor desde 3/9/2026) e **Emenda Regimental 55/2026** (definiu os ritos no STJ).',
      'O núcleo está no novo **art. 1.035-A do CPC**:',
      '- a questão deve ter relevância **econômica, política, social ou jurídica** que ultrapasse os interesses subjetivos do processo (§ 1º);',
      '- o recorrente a demonstra em **tópico específico e fundamentado**, sob pena de inadmissão; a apreciação é **exclusiva do STJ** (§§ 2º e 3º);',
      '- nas hipóteses do art. 105, § 3º, da Constituição, a relevância é **presumida** (§ 4º);',
      '- só se deixa de conhecer do recurso por falta de relevância com o voto de **2/3** dos membros do órgão julgador (§ 6º).',
      'O acórdão proferido nesse regime entrou no rol do **art. 927 (inciso III-A)**. E, conforme o **art. 1.030, I**, a origem barra o recurso especial quando o STJ já negou relevância à questão ou quando o acórdão recorrido segue o entendimento firmado.',
      'Direito intertemporal: o tópico específico é exigido nos recursos contra acórdãos **publicados após a entrada em vigor** da lei (art. 4º).',
    ],
    questoes: [
      q('rq1-u02-q1', 'Numa Seção com dez ministros, seis votam pela falta de relevância e quatro pela existência. O recurso pode deixar de ser conhecido por esse fundamento?',
        ['Sim, porque a maioria absoluta do órgão julgador foi alcançada', 'Não, porque a recusa depende de dois terços dos membros do órgão', 'Sim, porque a dúvida sobre a relevância se resolve contra o recorrente', 'Não, porque só a Corte Especial pode recusar a relevância da questão'], 1,
        'Dois terços de dez exigem sete votos. Com seis, não há recusa por falta de relevância (art. 1.035-A, § 6º).'),
      q('rq1-u02-q2', 'O vice-presidente do tribunal de origem inadmite o recurso especial porque considera que a questão, ainda não examinada pelo STJ, não tem relevância. O erro está em:',
        ['Ter dispensado a oitiva prévia do Ministério Público sobre a relevância', 'Ter decidido sozinho o que na origem dependeria do órgão especial', 'Ter usurpado um juízo que a lei reserva exclusivamente ao STJ', 'Ter deixado de suspender o processo até que o STJ julgasse o tema'], 2,
        'A origem confere a existência do tópico específico e aplica o que o STJ já decidiu. O juízo sobre a relevância em si é exclusivo do STJ.'),
      q('rq1-u02-q3', 'Acórdão publicado em agosto de 2026, recurso especial interposto em setembro, já com a lei em vigor. O tópico específico de relevância é exigível?',
        ['Não, porque o marco é a publicação do acórdão recorrido', 'Sim, porque o marco é a data de interposição do recurso', 'Sim, porque normas processuais têm aplicação imediata', 'Não, porque a exigência só começa com a meta de 2027'], 0,
        'O art. 4º elegeu a publicação do acórdão recorrido como marco, e ela foi anterior à vigência (3/9/2026).'),
    ],
  },
  {
    id: 'rq1-u03', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 4, paginas: 'seções 1 e 2',
    titulo: 'Quem escolhe as questões',
    leituraExterna: { fonte: 'artigo', paginas: 'Seções 1 e 2', recorte: 'Os trechos sobre a Secretaria de Gestão de Precedentes, a COGEPAC e a origem das propostas.', minutos: 2 },
    texto: [
      'Se a relevância serve para formar precedentes, a pergunta decisiva passa a ser **quem escolhe as questões**. O artigo descreve uma estrutura montada para isso:',
      '- a **Secretaria de Gestão de Precedentes (SPR)**, criada no início da gestão 2026–2028, reúne formação, gestão, divulgação e aplicação de precedentes;',
      '- a **COGEPAC** (Comissão Gestora de Precedentes, Jurisprudência e Ações Coletivas) pode propor **diretamente** às Seções e à Corte Especial a afetação de questões (**art. 44, X e XI, RISTJ**);',
      '- os **relatores** também propõem.',
      'Até 9/12/2026, foram **45 propostas**: **20 da COGEPAC** e **25 dos relatores**. A comissão, portanto, já responde por quase metade da pauta.',
      'Há ainda uma regra de transição importante: o **art. 6º das disposições transitórias da ER 55/2026** permite levar ao regime recursos contra acórdãos **anteriores** à Lei 15.484/2026. É isso que explica haver temas julgados tão cedo.',
      'Não confunda os dois planos: o tópico específico **não é exigido** nos recursos antigos, mas o STJ **pode** escolhê-los para formar precedente.',
    ],
    questoes: [
      q('rq1-u03-q1', 'O STJ seleciona como representativo um recurso contra acórdão publicado em 2025, sem tópico de relevância. A parte contrária sustenta que o recurso deveria ser inadmitido. A objeção:',
        ['Procede, porque a falta do tópico específico leva sempre à inadmissão', 'Procede, porque o novo regime só alcança recursos interpostos após a lei', 'Não procede, porque a COGEPAC pode suprir de ofício os requisitos do recurso', 'Não procede, porque o tópico não era exigível e a transição autoriza a escolha'], 3,
        'São dois planos: a exigência do tópico depende da data do acórdão; a submissão de recursos anteriores ao regime é autorizada pelo art. 6º das disposições transitórias.'),
      q('rq1-u03-q2', 'O que muda com o art. 44, X e XI, do RISTJ, segundo o artigo?',
        ['A comissão passa a julgar o mérito dos temas que ela própria selecionou', 'A comissão passa a propor diretamente aos colegiados a afetação de questões', 'A comissão passa a autorizar previamente as propostas feitas pelos relatores', 'A comissão passa a rever as teses fixadas pelas Seções e pela Corte Especial'], 1,
        'O poder é de proposta direta. Quem decide sobre a relevância e o mérito continua sendo o colegiado.'),
    ],
  },
  {
    id: 'rq1-a1', capitulo: C, bloco: B, tipo: 'aplicacao', minutos: 7, paginas: 'Parte 1',
    titulo: 'Aplicação: o tópico de relevância num recurso do Estado',
    texto: [
      'Situação hipotética: o Estado vai interpor recurso especial contra acórdão publicado em novembro de 2026. A discussão é sobre a interpretação de um artigo de lei federal que se repete em centenas de ações contra a Fazenda.',
      'O rascunho do tópico diz apenas: "a matéria é relevante, pois o acórdão contrariou lei federal e causou prejuízo ao erário".',
      'Use o bloco. Pergunte-se: o argumento mostra algo que **ultrapassa os interesses do processo**? Há hipótese de **presunção** a indicar? E, se o STJ prefere questões que gerem tese, o que o tópico deveria oferecer a quem **seleciona** temas?',
    ],
    questoes: [
      q('rq1-a1-q1', 'Qual reformulação responde melhor ao art. 1.035-A, § 1º, e à política descrita no artigo?',
        ['Detalhar o valor da condenação e o impacto dela no orçamento do órgão réu', 'Transcrever o dispositivo violado e demonstrar o erro do acórdão recorrido', 'Delimitar a questão jurídica, provar sua repetição e indicar a tese pretendida', 'Invocar o interesse público, que torna relevante todo recurso da Fazenda'], 2,
        'O erro do acórdão é mérito, e o interesse da Fazenda não gera presunção por si só. Repetição comprovada e questão bem delimitada mostram transcendência e aptidão para virar tema.'),
      q('rq1-a1-q2', 'Se a tese do Estado for minoritária no STJ, a preferência pelo precedente qualificado significa que:',
        ['O pedido de afetação pode consolidar contra o Estado uma tese obrigatória', 'O recurso não será conhecido, por contrariar a jurisprudência dominante', 'A afetação fica vedada, porque depende da concordância do recorrente', 'O risco é nulo, pois a tese só vincularia os processos já suspensos'], 0,
        'O precedente entra no rol do art. 927. Pedir tese quando a jurisprudência é desfavorável pode multiplicar a derrota.'),
    ],
    reflexao: 'Pense num recurso especial recente do Estado: a questão se presta a uma tese, ou seria mais prudente pedir julgamento restrito ao caso? Por quê?',
  },
];
