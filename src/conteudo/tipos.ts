// Formato do conteúdo do curso. Cada capítulo do livro vira um arquivo capNN.ts com blocos e unidades.

/** Pergunta de múltipla escolha (4 alternativas, uma certa). */
export interface Questao {
  /** Identificador estável: não mude depois de publicado (o progresso de revisão usa este id). */
  id: string;
  enunciado: string;
  alternativas: [string, string, string, string];
  /** Índice (0 a 3) da alternativa certa. */
  correta: 0 | 1 | 2 | 3;
  explicacao: string;
}

/**
 * Unidade de estudo: um recorte estreito do livro, tratado com a profundidade do livro.
 * "conteudo" ensina; "aplicacao" fecha um bloco com uma situação da vida em família.
 */
export interface Unidade {
  id: string;
  capitulo: number;
  bloco: string;
  tipo: 'conteudo' | 'aplicacao';
  titulo: string;
  /** Páginas do livro de onde vem o recorte. */
  paginas: string;
  /** Tempo estimado, em minutos (leitura + questões). */
  minutos: number;
  /**
   * Parágrafos. Marcação simples: **negrito**; linha começando com "- " vira item de lista.
   */
  texto: string[];
  questoes: Questao[];
  /** Só nas aplicações: pergunta aberta para pensar (a resposta fica guardada, se você escrever). */
  reflexao?: string;
  /** Trecho do texto original que a unidade cobre: do parágrafo `de` ao `ate` (ids de TextoFonte). */
  trecho?: { de: string; ate: string };
  /** Leitura no original publicado (PDF on-line), quando o texto não pode ser trazido para o app. */
  leituraExterna?: LeituraExterna;
}

/** Indica onde ler o original: a fonte (do curso), as páginas e o recorte, em palavras. */
export interface LeituraExterna {
  fonte: string;
  /** Páginas como impressas na publicação (ex.: "87"). */
  paginas: string;
  /** Página inicial como impressa, para abrir o PDF no ponto certo. Sem ela, a fonte é uma página da web. */
  paginaInicial?: number;
  /** Onde começar e onde parar (ex.: 'da seção "Informações da situação e da ação" até o fim da p. 87'). */
  recorte: string;
  /** Minutos estimados de leitura. */
  minutos: number;
}

/** Publicação on-line usada como fonte de leitura de um curso. */
export interface FonteExterna {
  titulo: string;
  referencia: string;
  url: string;
  /** Página do PDF = página impressa − deslocamento (ex.: revista começa na p. 75 → deslocamento 74). */
  deslocamento?: number;
}

/** Um parágrafo do texto original (extraído do PDF da fonte, só para leitura pessoal). */
export interface ParagrafoFonte {
  id: string;
  /** Página do livro em que o parágrafo começa. */
  pagina: number;
  tipo: 'paragrafo' | 'titulo' | 'subtitulo' | 'citacao' | 'item' | 'figura';
  /** Nas figuras e tabelas: a transcrição (pode ficar vazia). */
  texto: string;
  /** Figura ou tabela: arquivo recortado da página digitalizada, em public/figuras/<curso>/. */
  imagem?: string;
  legenda?: string;
}

/** Texto original de um capítulo, parágrafo a parágrafo. */
export interface TextoFonte {
  capitulo: number;
  paragrafos: ParagrafoFonte[];
}

export interface Bloco {
  id: string;
  capitulo: number;
  titulo: string;
}

export interface Capitulo {
  numero: number;
  titulo: string;
  autoria?: string;
  /** Capítulo ainda sem unidades (por exemplo, não digitalizado): aparece no mapa como "em breve". */
  pendente?: boolean;
  /** Texto original do capítulo, para a etapa de leitura das unidades. */
  fonte?: TextoFonte;
  blocos: Bloco[];
  unidades: Unidade[];
}

/** Um curso da estante: um livro, uma apostila, um tema. */
export interface Curso {
  id: string;
  titulo: string;
  subtitulo?: string;
  /** Referência da fonte (livro, autores, editora). */
  fonte?: string;
  /** Capa na estante: caminho de imagem em public/ (ex.: "/capas/renzulli.svg"). Sem capa, desenha-se uma capa tipográfica. */
  capa?: string;
  /** Cor de fundo da capa tipográfica (quando não há imagem). */
  corCapa?: string;
  /** Projeto no Claude (claude.ai) de cada pessoa, onde ela discute as dúvidas deste curso. Projetos são privados de cada conta. */
  projetoClaude?: Partial<Record<string, string>>;
  /** Quem vê o curso na estante (ex.: ['andre']). Sem isto, todos veem. É só organização da estante, não sigilo. */
  visivelPara?: string[];
  /** Como chamar as divisões do curso (padrão: "Cap."). */
  rotuloCapitulo?: string;
  /** Publicações on-line usadas nas leituras externas, por id. */
  fontesExternas?: Record<string, FonteExterna>;
  capitulos: Capitulo[];
}

/** Onde está o recorte: "p. 28" para páginas; o próprio texto para seções ou artigos ("seção 2"). */
export const localizacao = (paginas: string): string => (/^\d/.test(paginas) ? `p. ${paginas}` : paginas);

/** Atalho para escrever questões nos arquivos de conteúdo. */
export const q = (
  id: string,
  enunciado: string,
  alternativas: [string, string, string, string],
  correta: 0 | 1 | 2 | 3,
  explicacao: string,
): Questao => ({ id, enunciado, alternativas, correta, explicacao });
