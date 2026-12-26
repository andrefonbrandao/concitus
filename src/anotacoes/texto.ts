// Texto das anotações em aberto, pronto para colar numa conversa com o Claude.
import { localizacao, type Curso } from '../conteudo/tipos';
import type { Anotacao } from '../sessao/progresso';
import { agrupar } from './agrupar';
import { ROTULO_ETAPA, ROTULO_TIPO } from './contexto';

export function textoParaClaude(curso: Curso, anotacoes: Anotacao[]): string {
  const questao = (id?: string) => {
    if (!id) return undefined;
    for (const c of curso.capitulos) for (const u of c.unidades) for (const q of u.questoes) if (q.id === id) return q;
    return undefined;
  };
  const dia = new Date().toLocaleDateString('pt-BR');
  const linhas = [
    `Minhas anotações em aberto do estudo de "${curso.titulo}" (${dia}). Responda a cada uma, na ordem.`,
    '',
  ];
  let n = 0;
  for (const g of agrupar(curso, anotacoes)) {
    const ref = g.unidade ? `${g.rotulo} · ${g.unidade.titulo} (${localizacao(g.unidade.paginas)})` : g.rotulo;
    linhas.push(`## ${ref}`);
    for (const a of g.itens) {
      n += 1;
      linhas.push(`${n}. [${ROTULO_TIPO[a.tipo]} · ${ROTULO_ETAPA[a.etapa]}] ${a.texto}`);
      const q = questao(a.questaoId);
      if (q) linhas.push(`   (Questão na tela: ${q.enunciado})`);
    }
    linhas.push('');
  }
  return linhas.join('\n').trim() + '\n';
}
