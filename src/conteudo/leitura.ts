// Liga cada unidade ao trecho do texto original e soma o tempo de leitura à duração da unidade.
import type { Capitulo, Curso, ParagrafoFonte, Unidade } from './tipos';

/** Leitura atenta de texto técnico: cerca de 180 palavras por minuto. */
const PALAVRAS_POR_MINUTO = 180;

export function trecho(cap: Capitulo | undefined, u: Unidade): ParagrafoFonte[] {
  if (!cap?.fonte || !u.trecho) return [];
  const ps = cap.fonte.paragrafos;
  const i = ps.findIndex((p) => p.id === u.trecho!.de);
  const j = ps.findIndex((p) => p.id === u.trecho!.ate);
  if (i < 0 || j < i) return [];
  return ps.slice(i, j + 1);
}

export function minutosDeLeitura(ps: ParagrafoFonte[]): number {
  if (!ps.length) return 0;
  const palavras = ps.reduce((t, p) => t + p.texto.split(/\s+/).filter(Boolean).length, 0);
  return Math.max(1, Math.round(palavras / PALAVRAS_POR_MINUTO));
}

/** Devolve o curso com a duração das unidades já incluindo a leitura do original. */
export function prepararCurso(c: Curso): Curso {
  return {
    ...c,
    capitulos: c.capitulos.map((cap) => ({
      ...cap,
      unidades: cap.unidades.map((u) => ({ ...u, minutos: u.minutos + minutosDeLeitura(trecho(cap, u)) + (u.leituraExterna?.minutos ?? 0) })),
    })),
  };
}
