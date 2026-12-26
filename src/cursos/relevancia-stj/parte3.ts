// Parte 3 — Metas para 2027, ImbuIA e leitura crítica.
// Não mude os ids das questões depois de publicados: a revisão espaçada depende deles.
import { q, type Unidade } from '../../conteudo/tipos';

const C = 3;
const B = 'rq3-b1';

export const parte3: Unidade[] = [
  {
    id: 'rq3-u01', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 4, paginas: 'seção 3',
    titulo: 'Duzentos temas em 2027',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 3', recorte: 'A seção "O que esperar da RQF nos próximos anos", inteira.', minutos: 2 },
    texto: [
      'A Presidência anuncia duas metas:',
      '- **ao menos 200 novos temas de relevância em 2027**, combinando seleção criteriosa, propostas de relatores e da COGEPAC e uso da reafirmação de jurisprudência;',
      '- tratamento adequado, **antes da distribuição aos gabinetes**, de **100%** dos casos ligados a temas julgados ou suspensos, com **devolução à origem** quando couber.',
      'A segunda depende de triagem em massa. Para isso há o **ImbuIA**, sistema de **IA generativa** que identifica recursos cuja decisão recorrida trata de questão já submetida a precedente qualificado. Está em fase inicial, com promessa de **auditabilidade** e **validação humana**.',
      'O resultado esperado é inverter a curva de crescimento dos recursos especiais e agravos, a exemplo do que os autores dizem ter ocorrido no STF com a **repercussão geral**.',
      '**Leitura crítica (não está no artigo):** 200 temas por ano são cerca de **17 por mês**, acima do ritmo de propostas de 2026 (15). Como a reafirmação resolve tudo numa só sessão, é razoável supor que ela responda por boa parte da meta. É uma inferência: o artigo não diz quantos temas virão de cada rito.',
    ],
    questoes: [
      q('rq3-u01-q1', 'Um recurso do Estado trata de questão já decidida em tema de relevância. Se a segunda meta for cumprida, o que tende a acontecer no STJ?',
        ['O recurso será distribuído, e o relator decidirá se aplica ou não o tema', 'O recurso será afetado, para que a tese seja reexaminada pelo colegiado', 'O recurso será tratado antes da distribuição e, se couber, devolvido à origem', 'O recurso será julgado pelo ImbuIA, com revisão posterior pelo gabinete'], 2,
        'A meta é resolver esses casos antes de chegarem aos gabinetes. O ImbuIA identifica; a validação é humana.'),
      q('rq3-u01-q2', 'Que cautela a triagem por IA recomenda ao recorrente cujo caso tem uma particularidade relevante?',
        ['Expor a distinção logo no início, de modo claro e destacado no recurso', 'Omitir a existência do tema, para evitar que o sistema associe o caso a ele', 'Pedir a exclusão do processo do sistema, direito assegurado pela nova lei', 'Aguardar a devolução à origem, momento próprio para apontar a distinção'], 0,
        'Se a associação ao tema ocorre cedo, a distinção precisa estar visível cedo. Omitir o tema seria falta de lealdade e ineficaz.'),
    ],
  },
  {
    id: 'rq3-u02', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 5, paginas: 'seção 4',
    titulo: 'O que o balanço ainda não prova',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 4', recorte: 'As considerações finais.', minutos: 2 },
    texto: [
      'Os autores consideram o começo promissor, mas fazem uma ressalva importante: é **cedo** para medir o efeito sobre o volume de recursos. Os indicadores decisivos só virão com os anos:',
      '- redução da **litigiosidade repetitiva**;',
      '- **observância das teses** pelas instâncias de origem;',
      '- **qualidade** dos julgamentos de mérito.',
      '**Leitura crítica (não está no artigo).** Lembre que é um balanço **institucional**, escrito por quem conduz a política. Quatro pontos ficam em aberto:',
      '- **quantidade × qualidade**: a meta mede número de temas, mas o próprio artigo diz que o decisivo é outra coisa;',
      '- **debate**: a reafirmação em sessão virtual acelera, mas encurta o espaço para contraditório ampliado e amici curiae;',
      '- **filtro silencioso**: se quase nada é recusado por falta de relevância, o filtro opera por outras vias, como a incompetência e a negativa de seguimento na origem;',
      '- **superação**: com muitas teses fixadas depressa, cresce a importância de meios para distinguir e rever precedentes, tema que o artigo não enfrenta.',
    ],
    questoes: [
      q('rq3-u02-q1', 'Em dezembro de 2027, o STJ anuncia 210 temas. Pelos critérios dos próprios autores, isso demonstra que:',
        ['O regime deu certo, porque a meta fixada pela Presidência foi superada', 'A meta foi cumprida, mas o êxito do regime depende de outros indicadores', 'O regime falhou, porque o excesso de temas compromete a qualidade das teses', 'A litigiosidade caiu, porque cada tema elimina os recursos correspondentes'], 1,
        'Número de temas é meio. Os autores apontam como decisivos a litigiosidade, a observância na origem e a qualidade do mérito.'),
      q('rq3-u02-q2', 'Qual destas afirmações é dos autores, e não uma crítica acrescentada pelo curso?',
        ['A sessão virtual encurta o espaço para o contraditório ampliado', 'A meta numérica pode prejudicar a qualidade das teses fixadas', 'A cautela dos ministros explica a falta de temas sem relevância', 'A comparação com os repetitivos mistura propostas e afetações'], 2,
        'Separar o que a fonte diz do que se conclui sobre ela é essencial ao citá-la. As outras três são leitura crítica.'),
    ],
  },
  {
    id: 'rq3-a1', capitulo: C, bloco: B, tipo: 'aplicacao', minutos: 8, paginas: 'Partes 1 a 3',
    titulo: 'Aplicação: levar o tema para a aula de precedentes',
    texto: [
      'Um aluno pergunta: "Professor, então a relevância é a repercussão geral do STJ? E, se tudo vira tese, por que ainda chamar de filtro?"',
      'Monte uma resposta de três minutos com o que estudou:',
      '- a semelhança: transcendência, quórum de **2/3** para recusar e efeito sobre os demais recursos;',
      '- a escolha do STJ: **preferência** pelo precedente qualificado, sem excluir o julgamento restrito ao caso;',
      '- um exemplo de cada caminho: **1.476** (incompetência), **1.488** (reafirmação) e **1.484** (bifásico);',
      '- o ponto em aberto: ainda **não há** tema recusando relevância.',
    ],
    questoes: [
      q('rq3-a1-q1', 'Qual resposta ao aluno é a mais precisa?',
        ['É idêntica à repercussão geral, e por isso o STJ julga só por meio de teses', 'É só um filtro, e as teses decorrem do regime dos recursos repetitivos', 'Inspira-se nela, mas o STJ a usa sobretudo para selecionar e fixar precedentes', 'Substitui a repercussão geral quando a causa envolve também lei federal'], 2,
        'A matriz é próxima, mas o uso descrito no artigo privilegia a formação de precedentes, sem eliminar a função de filtro.'),
      q('rq3-a1-q2', 'Para mostrar em aula que "decisão negativa" não é sinônimo de "falta de relevância", o melhor exemplo é o:',
        ['Tema 1.476, em que se afirmou não caber recurso especial', 'Tema 1.484, em que se discute a penhora de valores de empresas', 'Tema 1.482, em que se dispensou notificação a cada registro', 'Tema 1.475, em que se suspenderam processos em todo o país'], 0,
        'O Tema 1.476 é negativo por incompetência do STJ. Nenhum tema, até o balanço, havia recusado relevância.'),
    ],
    reflexao: 'Você concorda que a relevância deva servir mais à formação de precedentes do que à filtragem de recursos? Que argumento contrário levaria mais a sério?',
  },
];
