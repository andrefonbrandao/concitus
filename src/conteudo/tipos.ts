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
  capitulos: Capitulo[];
}

/** Atalho para escrever questões nos arquivos de conteúdo. */
export const q = (
  id: string,
  enunciado: string,
  alternativas: [string, string, string, string],
  correta: 0 | 1 | 2 | 3,
  explicacao: string,
): Questao => ({ id, enunciado, alternativas, correta, explicacao });
