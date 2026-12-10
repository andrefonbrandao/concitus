// Agrupa anotações por unidade, na ordem do curso (usado na tela e no PDF).
import type { Curso, Unidade } from '../conteudo/tipos';
import type { Anotacao } from '../sessao/progresso';

export interface GrupoAnotacoes {
  unidade?: Unidade;
  rotulo: string;
  itens: Anotacao[];
}

/** Agrupa as anotações pela ordem do curso; as que não têm unidade vão para "Anotações gerais", no fim. */
export function agrupar(curso: Curso, anotacoes: Anotacao[]): GrupoAnotacoes[] {
  const grupos: GrupoAnotacoes[] = [];
  for (const cap of curso.capitulos)
    for (const u of cap.unidades) {
      const itens = anotacoes.filter((a) => a.unidadeId === u.id).sort((x, y) => x.criada.localeCompare(y.criada));
      if (!itens.length) continue;
      const bloco = cap.blocos.find((b) => b.id === u.bloco);
      grupos.push({ unidade: u, rotulo: `${curso.rotuloCapitulo ?? 'Cap.'} ${cap.numero}${bloco ? ` · ${bloco.titulo}` : ''}`, itens });
    }
  const ids = new Set(curso.capitulos.flatMap((c) => c.unidades.map((u) => u.id)));
  const gerais = anotacoes.filter((a) => !a.unidadeId || !ids.has(a.unidadeId)).sort((x, y) => x.criada.localeCompare(y.criada));
  if (gerais.length) grupos.push({ rotulo: 'Anotações gerais', itens: gerais });
  return grupos;
}

