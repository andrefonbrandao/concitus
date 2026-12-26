// Gera o PDF das anotações, organizado por capítulo e unidade, para mandar ao Claude ou guardar.
import { jsPDF } from 'jspdf';
import { localizacao, type Curso } from '../conteudo/tipos';
import { agrupar } from './agrupar';
import { estadoDa, type Anotacao, type EstadoAnotacao } from '../sessao/progresso';
import { ROTULO_ETAPA, ROTULO_TIPO } from './contexto';

const dataHora = (iso: string) =>
  new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export function gerarPdf(curso: Curso, anotacoes: Anotacao[], filtro: EstadoAnotacao | 'todas'): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const M = 18;
  const L = 210 - 2 * M;
  let y = M;

  const espaco = (h: number) => {
    if (y + h > 297 - M) {
      doc.addPage();
      y = M;
    }
  };
  const escrever = (texto: string, tam: number, estilo: 'normal' | 'bold' | 'italic' = 'normal', cor = 30, recuo = 0) => {
    doc.setFont('helvetica', estilo);
    doc.setFontSize(tam);
    doc.setTextColor(cor);
    const linhas = doc.splitTextToSize(texto, L - recuo) as string[];
    const alt = tam * 0.42;
    for (const l of linhas) {
      espaco(alt);
      doc.text(l, M + recuo, y);
      y += alt;
    }
  };
  const questao = (id?: string) => {
    if (!id) return undefined;
    for (const c of curso.capitulos) for (const u of c.unidades) for (const q of u.questoes) if (q.id === id) return q;
    return undefined;
  };

  escrever(`Anotações de estudo — ${curso.titulo}`, 16, 'bold', 20);
  y += 1;
  const total = anotacoes.length;
  escrever(
    `${total} ${total === 1 ? 'anotação' : 'anotações'}${filtro === 'aberta' ? ' em aberto' : filtro === 'registro' ? ' do registro permanente' : filtro === 'resolvida' ? ' resolvidas' : ''} · gerado em ${dataHora(new Date().toISOString())}${curso.fonte ? ` · Fonte: ${curso.fonte}` : ''}`,
    9,
    'normal',
    110,
  );
  y += 4;

  for (const g of agrupar(curso, anotacoes)) {
    espaco(22);
    doc.setDrawColor(200);
    doc.line(M, y, M + L, y);
    y += 6;
    escrever(g.rotulo.toUpperCase(), 8, 'bold', 110);
    y += 0.5;
    if (g.unidade) {
      escrever(g.unidade.titulo, 12.5, 'bold', 20);
      escrever(`Unidade ${g.unidade.id} · ${curso.fontesExternas ? 'fonte' : 'livro'}, ${localizacao(g.unidade.paginas)}`, 8.5, 'normal', 110);
    }
    y += 2.5;
    for (const a of g.itens) {
      espaco(16);
      const cab = `${ROTULO_TIPO[a.tipo]} · ${ROTULO_ETAPA[a.etapa]} · ${dataHora(a.criada)}${estadoDa(a) === 'resolvida' ? ' · resolvida' : estadoDa(a) === 'registro' ? ' · registro' : ''}`;
      escrever(cab, 8.5, 'bold', a.tipo === 'duvida' ? 150 : 90, 3);
      const q = questao(a.questaoId);
      if (q) escrever(`Questão: ${q.enunciado}`, 8.5, 'italic', 110, 3);
      y += 0.5;
      escrever(a.texto, 10.5, 'normal', 25, 3);
      y += 4;
    }
  }

  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(140);
    doc.text(`Concitus · ${i}/${n}`, 210 - M, 297 - 8, { align: 'right' });
  }
  return doc;
}

/** Entrega o PDF: no celular, abre o menu de compartilhar (para mandar direto ao Claude); senão, baixa. */
export async function entregarPdf(doc: jsPDF, nome: string): Promise<void> {
  const arquivo = new File([doc.output('blob')], nome, { type: 'application/pdf' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [arquivo] })) {
    try {
      await nav.share({ files: [arquivo], title: nome });
      return;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
  }
  doc.save(nome);
}
