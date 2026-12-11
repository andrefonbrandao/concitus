// Progresso do estudo: o que já foi estudado, a agenda de revisão de cada questão e as reflexões.
// O mesmo documento fica no aparelho (para funcionar sem internet) e no servidor (para valer em
// todos os aparelhos). Quando os dois divergem, `juntar` combina item a item, sem perder nada.

export interface EstadoQuestao {
  /** Caixa da revisão espaçada (0 = errou há pouco; quanto maior, mais espaçada). */
  caixa: number;
  /** Data (AAAA-MM-DD) em que a questão volta para revisão. */
  proxima: string;
  acertos: number;
  erros: number;
  /** Momento da última resposta (ISO). Decide qual versão vale ao juntar aparelhos. */
  ultima: string;
}

export interface RegistroSessao {
  id: string;
  inicio: string;
  minutos: number;
  unidades: number;
  revisoes: number;
}

export type TipoAnotacao = 'duvida' | 'consideracao' | 'ponderacao';
export type EstadoAnotacao = 'aberta' | 'resolvida' | 'registro';
export const estadoDa = (a: Anotacao): EstadoAnotacao => (a.registro ? 'registro' : a.resolvida ? 'resolvida' : 'aberta');
export type EtapaAnotacao = 'licao' | 'livro' | 'questao' | 'revisao' | 'reflexao' | 'geral';

/** Anotação livre do estudante, ligada (ou não) a uma unidade e à etapa em que foi feita. */
export interface Anotacao {
  id: string;
  tipo: TipoAnotacao;
  texto: string;
  unidadeId?: string;
  etapa: EtapaAnotacao;
  /** Questão que estava na tela, quando a anotação foi feita durante uma questão ou revisão. */
  questaoId?: string;
  criada: string;
  /** Última alteração (ISO). Decide qual versão vale ao juntar aparelhos. */
  editada: string;
  resolvida?: boolean;
  /** Entrou no registro permanente (ISO): conclusão ou ponderação consolidada; não está aberta nem simplesmente resolvida. */
  registro?: string;
  /** Apagada (fica marcada para que a exclusão chegue aos outros aparelhos). */
  apagada?: boolean;
}

export interface ProgressoCurso {
  unidades: Record<string, { concluida: string }>;
  questoes: Record<string, EstadoQuestao>;
  reflexoes: Record<string, { texto: string; em: string }>;
  sessoes: RegistroSessao[];
  /** Ausente em progressos salvos antes das anotações existirem. */
  anotacoes?: Record<string, Anotacao>;
}

export interface Progresso {
  cursos: Record<string, ProgressoCurso>;
}

export const progressoVazio = (): Progresso => ({ cursos: {} });
export const cursoVazio = (): ProgressoCurso => ({ unidades: {}, questoes: {}, reflexoes: {}, sessoes: [], anotacoes: {} });

/** Intervalos (em dias) de cada caixa. Errou: volta amanhã. Acertou: sobe uma caixa. */
export const INTERVALOS = [1, 3, 7, 14, 30, 60];

/** Data local AAAA-MM-DD. */
export function hojeLocal(agora = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${agora.getFullYear()}-${p(agora.getMonth() + 1)}-${p(agora.getDate())}`;
}

export function somarDias(data: string, dias: number): string {
  const [a, m, d] = data.split('-').map(Number);
  const r = new Date(Date.UTC(a, m - 1, d + dias));
  return r.toISOString().slice(0, 10);
}

/** Registra uma resposta e calcula a próxima revisão. */
export function responder(anterior: EstadoQuestao | undefined, acertou: boolean, hoje: string, agoraIso: string): EstadoQuestao {
  const base = anterior ?? { caixa: 0, proxima: hoje, acertos: 0, erros: 0, ultima: agoraIso };
  // Primeira vez e acertou: começa na caixa 1 (volta em 3 dias). Errou: caixa 0 (volta amanhã).
  const caixa = acertou ? (anterior ? Math.min(base.caixa + 1, INTERVALOS.length - 1) : 1) : 0;
  return {
    caixa,
    proxima: somarDias(hoje, INTERVALOS[caixa]),
    acertos: base.acertos + (acertou ? 1 : 0),
    erros: base.erros + (acertou ? 0 : 1),
    ultima: agoraIso,
  };
}

function juntarCurso(a: ProgressoCurso, b: ProgressoCurso): ProgressoCurso {
  const unidades = { ...b.unidades };
  for (const [id, v] of Object.entries(a.unidades)) {
    const o = unidades[id];
    unidades[id] = !o || v.concluida < o.concluida ? v : o;
  }
  const questoes = { ...b.questoes };
  for (const [id, v] of Object.entries(a.questoes)) {
    const o = questoes[id];
    questoes[id] = !o || v.ultima > o.ultima ? v : o;
  }
  const reflexoes = { ...b.reflexoes };
  for (const [id, v] of Object.entries(a.reflexoes)) {
    const o = reflexoes[id];
    reflexoes[id] = !o || v.em > o.em ? v : o;
  }
  const vistas = new Set<string>();
  const sessoes = [...a.sessoes, ...b.sessoes]
    .filter((s) => (vistas.has(s.id) ? false : (vistas.add(s.id), true)))
    .sort((x, y) => x.inicio.localeCompare(y.inicio));
  const anotacoes = { ...(b.anotacoes ?? {}) };
  for (const [id, v] of Object.entries(a.anotacoes ?? {})) {
    const o = anotacoes[id];
    anotacoes[id] = !o || v.editada > o.editada ? v : o;
  }
  return { unidades, questoes, reflexoes, sessoes, anotacoes };
}

/** Combina dois progressos (por exemplo, o do celular e o do servidor) sem perder nada. */
export function juntar(a: Progresso, b: Progresso): Progresso {
  const ids = new Set([...Object.keys(a.cursos), ...Object.keys(b.cursos)]);
  const cursos: Record<string, ProgressoCurso> = {};
  for (const id of ids) cursos[id] = juntarCurso(a.cursos[id] ?? cursoVazio(), b.cursos[id] ?? cursoVazio());
  return { cursos };
}

/** Confere (por cima) se um objeto recebido tem o formato de progresso. */
export function ehProgresso(x: unknown): x is Progresso {
  if (!x || typeof x !== 'object') return false;
  const c = (x as { cursos?: unknown }).cursos;
  if (!c || typeof c !== 'object') return false;
  return Object.values(c as Record<string, unknown>).every(
    (p) => !!p && typeof p === 'object' && 'unidades' in p && 'questoes' in p && 'reflexoes' in p && Array.isArray((p as { sessoes?: unknown }).sessoes),
  );
}
