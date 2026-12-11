import { pessoaAtual } from '../sessao/sincronia';
// Lista das anotações do curso: filtrar, editar, marcar como resolvida, apagar e exportar em PDF.
import { useState } from 'react';
import type { Curso } from '../conteudo/tipos';
import type { Anotacao, ProgressoCurso } from '../sessao/progresso';
import { ROTULO_ETAPA, ROTULO_TIPO } from './contexto';
import { FolhaAnotacao } from './FolhaAnotacao';
import { agrupar } from './agrupar';

const dataCurta = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

export function AnotacoesTela({
  curso,
  prog,
  onAlterar,
  onVoltar,
}: {
  curso: Curso;
  prog: ProgressoCurso;
  onAlterar: (a: Anotacao) => void;
  onVoltar: () => void;
}) {
  const projeto = curso.projetoClaude?.[pessoaAtual()];
  const [soAbertas, setSoAbertas] = useState(true);
  const [editando, setEditando] = useState<Anotacao | null>(null);
  const [gerando, setGerando] = useState(false);
  const todas = Object.values(prog.anotacoes ?? {}).filter((a) => !a.apagada);
  const visiveis = soAbertas ? todas.filter((a) => !a.resolvida) : todas;
  const grupos = agrupar(curso, visiveis);

  const exportar = async () => {
    setGerando(true);
    try {
      // O gerador de PDF só é carregado quando você pede o PDF (deixa o app leve).
      const { entregarPdf, gerarPdf } = await import('./pdf');
      const doc = gerarPdf(curso, visiveis, soAbertas);
      const dia = new Date().toISOString().slice(0, 10);
      await entregarPdf(doc, `Anotacoes ${curso.id} ${dia}.pdf`);
    } finally {
      setGerando(false);
    }
  };
  const mudar = (a: Anotacao, m: Partial<Anotacao>) => onAlterar({ ...a, ...m, editada: new Date().toISOString() });

  return (
    <div className="anotacoes">
      <button className="discreto voltar" onClick={onVoltar}>
        ← Voltar ao curso
      </button>
      <h1>Anotações</h1>
      <p className="subtitulo">{curso.titulo}</p>

      <div className="fichas">
        <button className={`ficha ${soAbertas ? 'escolhida' : ''}`} onClick={() => setSoAbertas(true)}>
          Em aberto ({todas.filter((a) => !a.resolvida).length})
        </button>
        <button className={`ficha ${!soAbertas ? 'escolhida' : ''}`} onClick={() => setSoAbertas(false)}>
          Todas ({todas.length})
        </button>
      </div>

      <button className="primario" disabled={!visiveis.length || gerando} onClick={exportar}>
        {gerando ? 'Gerando PDF…' : `Exportar PDF (${visiveis.length})`}
      </button>
      {projeto && (
        <a className="botao secundario" href={projeto} target="_blank" rel="noreferrer">
          💬 Discutir no Claude
        </a>
      )}
      <p className="nota">
        O PDF sai organizado por unidade, na ordem do curso.
        {projeto ? ' Exporte, toque em “Discutir no Claude”, comece uma conversa nova no projeto e anexe o PDF.' : ' No celular, abre o menu de compartilhar: dá para mandar direto ao Claude.'}
      </p>

      {grupos.length === 0 && <p className="nota">Nenhuma anotação {soAbertas ? 'em aberto' : 'ainda'}. Use o botão ✎ Anotar, em qualquer tela.</p>}

      {grupos.map((g) => (
        <section key={g.unidade?.id ?? 'geral'} className="grupo-anotacoes">
          <div className="rotulo">{g.rotulo}</div>
          {g.unidade && <h3>{g.unidade.titulo}</h3>}
          {g.itens.map((a) => (
            <div key={a.id} className={`anotacao ${a.tipo} ${a.resolvida ? 'resolvida' : ''}`}>
              <div className="anotacao-cab">
                <span className={`selo ${a.tipo}`}>{ROTULO_TIPO[a.tipo]}</span>
                <span className="min">
                  {ROTULO_ETAPA[a.etapa]} · {dataCurta(a.criada)}
                </span>
              </div>
              <p>{a.texto}</p>
              <div className="anotacao-acoes">
                <button className="discreto" onClick={() => mudar(a, { resolvida: !a.resolvida })}>
                  {a.resolvida ? 'Reabrir' : 'Marcar resolvida'}
                </button>
                <button className="discreto" onClick={() => setEditando(a)}>
                  Editar
                </button>
                <ApagarBotao onApagar={() => mudar(a, { apagada: true })} />
              </div>
            </div>
          ))}
        </section>
      ))}

      {editando && (
        <FolhaAnotacao
          curso={curso}
          existente={editando}
          onFechar={() => setEditando(null)}
          onSalvar={(a) => {
            onAlterar(a);
            setEditando(null);
          }}
        />
      )}
    </div>
  );
}

/** Apagar pede um segundo toque (sem caixa de diálogo do navegador). */
function ApagarBotao({ onApagar }: { onApagar: () => void }) {
  const [certeza, setCerteza] = useState(false);
  return certeza ? (
    <button className="discreto perigo" onClick={onApagar}>
      Tocar de novo para apagar
    </button>
  ) : (
    <button className="discreto" onClick={() => setCerteza(true)}>
      Apagar
    </button>
  );
}
