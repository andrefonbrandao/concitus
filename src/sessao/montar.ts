// Monta a sessão de estudo a partir do tempo disponível.
// A profundidade é sempre a mesma; o tempo decide QUANTAS unidades entram.
import type { Questao, Unidade } from '../conteudo/tipos';
import type { ProgressoCurso } from './progresso';

export type ItemSessao =
  | { tipo: 'revisao'; questao: Questao; unidade: Unidade }
  | { tipo: 'unidade'; unidade: Unidade };

export interface Sessao {
  itens: ItemSessao[];
  /** Minutos estimados da sessão montada. */
  estimativa: number;
  /** Não há mais unidades novas no curso (só revisão). */
  cursoConcluido: boolean;
}

/** Cada questão de revisão conta como 1 minuto. */
export const MIN_POR_REVISAO = 1;

/** Fração do tempo reservada às revisões vencidas (o resto vai para unidades novas). */
function cotaRevisao(minutos: number): number {
  if (minutos <= 5) return 2;
  return Math.max(2, Math.round(minutos * 0.3));
}

export function montarSessao(unidades: Unidade[], prog: ProgressoCurso, minutos: number, hoje: string): Sessao {
  const porQuestao = new Map<string, { questao: Questao; unidade: Unidade }>();
  for (const u of unidades) for (const q of u.questoes) porQuestao.set(q.id, { questao: q, unidade: u });

  const novas = unidades.filter((u) => !prog.unidades[u.id]);

  // Revisões vencidas: as mais atrasadas primeiro; em empate, as de caixa mais baixa (mais frágeis).
  const vencidas = Object.entries(prog.questoes)
    .filter(([id, e]) => e.proxima <= hoje && porQuestao.has(id))
    .sort(([, a], [, b]) => a.proxima.localeCompare(b.proxima) || a.caixa - b.caixa)
    .map(([id]) => porQuestao.get(id)!);

  const itens: ItemSessao[] = [];
  let usado = 0;

  const cota = novas.length === 0 ? minutos : Math.min(cotaRevisao(minutos), minutos);
  for (const r of vencidas) {
    if (usado + MIN_POR_REVISAO > cota) break;
    itens.push({ tipo: 'revisao', ...r });
    usado += MIN_POR_REVISAO;
  }

  // Unidades novas, na ordem do curso, enquanto couberem (tolerância de 1 minuto).
  for (const u of novas) {
    const cabe = usado + u.minutos <= minutos + 1;
    if (!cabe) {
      // Nunca devolve uma sessão vazia: se nada coube, entra a próxima unidade mesmo assim.
      if (itens.length === 0) {
        itens.push({ tipo: 'unidade', unidade: u });
        usado += u.minutos;
      }
      break;
    }
    itens.push({ tipo: 'unidade', unidade: u });
    usado += u.minutos;
  }

  // Sobrou tempo e não há mais novidades: completa com revisões vencidas restantes e, depois,
  // com reforço das questões mais frágeis (ainda que não vencidas).
  if (usado + MIN_POR_REVISAO <= minutos && novas.length === 0) {
    const ja = new Set(itens.flatMap((i) => (i.tipo === 'revisao' ? [i.questao.id] : [])));
    const reforco = Object.entries(prog.questoes)
      .filter(([id]) => !ja.has(id) && porQuestao.has(id))
      .sort(([, a], [, b]) => a.caixa - b.caixa || a.proxima.localeCompare(b.proxima))
      .map(([id]) => porQuestao.get(id)!);
    for (const r of reforco) {
      if (usado + MIN_POR_REVISAO > minutos) break;
      itens.push({ tipo: 'revisao', ...r });
      usado += MIN_POR_REVISAO;
    }
  }

  // Revisões intercaladas: metade antes das unidades novas, metade depois (ajuda a fixar).
  const revisoes = itens.filter((i) => i.tipo === 'revisao');
  const novasItens = itens.filter((i) => i.tipo === 'unidade');
  const metade = Math.ceil(revisoes.length / 2);
  const ordenados = novasItens.length ? [...revisoes.slice(0, metade), ...novasItens, ...revisoes.slice(metade)] : revisoes;

  return { itens: ordenados, estimativa: usado, cursoConcluido: novas.length === 0 };
}

/** Quantas revisões estão vencidas hoje. */
export function revisoesVencidas(unidades: Unidade[], prog: ProgressoCurso, hoje: string): number {
  const ids = new Set(unidades.flatMap((u) => u.questoes.map((q) => q.id)));
  return Object.entries(prog.questoes).filter(([id, e]) => ids.has(id) && e.proxima <= hoje).length;
}
