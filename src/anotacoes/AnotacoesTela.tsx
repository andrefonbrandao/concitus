// Lista das anotações do curso: filtrar, editar, resolver, levar ao registro permanente, apagar, discutir no Claude e exportar em PDF.
import { useState } from 'react';
import type { Curso } from '../conteudo/tipos';
import { estadoDa, type Anotacao, type EstadoAnotacao, type ProgressoCurso } from '../sessao/progresso';
import { BotaoDiscutir } from './BotaoDiscutir';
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
  const [filtro, setFiltro] = useState<EstadoAnotacao | 'todas'>('aberta');
  const [editando, setEditando] = useState<Anotacao | null>(null);
  const [gerando, setGerando] = useState(false);
  const todas = Object.values(prog.anotacoes ?? {}).filter((a) => !a.apagada);
  const conta = (e: EstadoAnotacao) => todas.filter((a) => estadoDa(a) === e).length;
  const visiveis = filtro === 'todas' ? todas : todas.filter((a) => estadoDa(a) === filtro);
  const grupos = agrupar(curso, visiveis);

  const exportar = async () => {
    setGerando(true);
    try {
      // O gerador de PDF só é carregado quando você pede o PDF (deixa o app leve).
      const { entregarPdf, gerarPdf } = await import('./pdf');
      const doc = gerarPdf(curso, visiveis, filtro);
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

      <BotaoDiscutir curso={curso} prog={prog} className="linha-anotacoes link-projeto" />
      <p className="nota">Copia as anotações em aberto, organizadas por unidade, e abre o projeto: comece uma conversa nova e cole.</p>

      <div className="fichas">
        {(
          [
            ['aberta', 'Em aberto'],
            ['registro', 'Registro'],
            ['resolvida', 'Resolvidas'],
            ['todas', 'Todas'],
          ] as const
        ).map(([f, nome]) => (
          <button key={f} className={`ficha ${filtro === f ? 'escolhida' : ''}`} onClick={() => setFiltro(f)}>
            {nome} ({f === 'todas' ? todas.length : conta(f)})
          </button>
        ))}
      </div>
      {filtro === 'registro' && (
        <p className="nota">Registro permanente: suas conclusões e ponderações consolidadas. Não contam como "em aberto" nem vão para o Claude.</p>
      )}

      <button className="secundario" disabled={!visiveis.length || gerando} onClick={exportar}>
        {gerando ? 'Gerando PDF…' : `Exportar PDF para mim (${visiveis.length})`}
      </button>

      {grupos.length === 0 && (
        <p className="nota">
          {filtro === 'registro' ? 'Nada no registro ainda. Em qualquer anotação, toque em “Levar ao registro”.' : 'Nenhuma anotação aqui. Use o botão ✎ Anotar, em qualquer tela.'}
        </p>
      )}

      {grupos.map((g) => (
        <section key={g.unidade?.id ?? 'geral'} className="grupo-anotacoes">
          <div className="rotulo">{g.rotulo}</div>
          {g.unidade && <h3>{g.unidade.titulo}</h3>}
          {g.itens.map((a) => (
            <div key={a.id} className={`anotacao ${a.tipo} ${estadoDa(a)}`}>
              <div className="anotacao-cab">
                <span className={`selo ${a.tipo}`}>{ROTULO_TIPO[a.tipo]}</span>
                <span className="min">
                  {estadoDa(a) === 'registro' && '★ registro · '}
                  {ROTULO_ETAPA[a.etapa]} · {dataCurta(a.criada)}
                </span>
              </div>
              <p>{a.texto}</p>
              <div className="anotacao-acoes">
                {estadoDa(a) === 'aberta' && (
                  <button className="discreto" onClick={() => mudar(a, { resolvida: true })}>
                    Marcar resolvida
                  </button>
                )}
                {estadoDa(a) !== 'aberta' && (
                  <button className="discreto" onClick={() => mudar(a, { resolvida: false, registro: undefined })}>
                    Reabrir
                  </button>
                )}
                {estadoDa(a) !== 'registro' && (
                  <button className="discreto" onClick={() => mudar(a, { resolvida: false, registro: new Date().toISOString() })}>
                    Levar ao registro
                  </button>
                )}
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
