// Tela do curso: escolher o tempo de hoje, ver o progresso e o mapa das unidades.
import { pessoaAtual } from '../sessao/sincronia';
import { useMemo, useState } from 'react';
import { MarcaLocal } from '../anotacoes/contexto';
import type { Curso, Unidade } from '../conteudo/tipos';
import { unidadesDoCurso } from '../cursos';
import { montarSessao, revisoesVencidas, type Sessao } from '../sessao/montar';
import { hojeLocal, type ProgressoCurso } from '../sessao/progresso';

const TEMPOS = [5, 10, 15, 20, 30, 45, 60];

export function CursoTela({
  curso,
  prog,
  onComecar,
  onVoltar,
  onAnotacoes,
  mostrarVoltar,
}: {
  curso: Curso;
  prog: ProgressoCurso;
  onComecar: (s: Sessao, minutos: number) => void;
  onVoltar: () => void;
  onAnotacoes: () => void;
  mostrarVoltar: boolean;
}) {
  const projeto = curso.projetoClaude?.[pessoaAtual()];
  const unidades = useMemo(() => unidadesDoCurso(curso), [curso]);
  const hoje = hojeLocal();
  const [minutos, setMinutos] = useState<number | null>(null);
  const [aberto, setAberto] = useState<number | null>(() => {
    const prox = unidades.find((u) => !prog.unidades[u.id]);
    return prox ? prox.capitulo : null;
  });

  const feitas = unidades.filter((u) => prog.unidades[u.id]).length;
  const vencidas = revisoesVencidas(unidades, prog, hoje);
  const previa = minutos ? montarSessao(unidades, prog, minutos, hoje) : null;
  const reflexoes = unidades.filter((u) => prog.reflexoes[u.id]);
  const semana = prog.sessoes.filter((s) => s.inicio >= new Date(Date.now() - 7 * 864e5).toISOString());
  const minutosSemana = semana.reduce((t, s) => t + s.minutos, 0);
  const anotacoes = Object.values(prog.anotacoes ?? {}).filter((a) => !a.apagada);
  const abertas = anotacoes.filter((a) => !a.resolvida).length;

  const avulsa = (u: Unidade) => onComecar({ itens: [{ tipo: 'unidade', unidade: u }], estimativa: u.minutos, cursoConcluido: false }, u.minutos);

  return (
    <div className="curso">
      <MarcaLocal etapa="geral" />
      {mostrarVoltar && (
        <button className="discreto voltar" onClick={onVoltar}>
          ← Estante
        </button>
      )}
      <h1>{curso.titulo}</h1>
      {curso.subtitulo && <p className="subtitulo">{curso.subtitulo}</p>}

      <div className="numeros">
        <div>
          <strong>
            {feitas}/{unidades.length}
          </strong>
          <span>unidades</span>
        </div>
        <div>
          <strong>{vencidas}</strong>
          <span>{vencidas === 1 ? 'revisão hoje' : 'revisões hoje'}</span>
        </div>
        <div>
          <strong>{minutosSemana}</strong>
          <span>min na semana</span>
        </div>
      </div>
      <div className="trilho">
        <div style={{ width: `${unidades.length ? (100 * feitas) / unidades.length : 0}%` }} />
      </div>

      <button className="linha-anotacoes" onClick={onAnotacoes}>
        <span>✎ Anotações</span>
        <span className="min">
          {anotacoes.length === 0 ? 'nenhuma ainda' : `${abertas} em aberto · ${anotacoes.length} no total`}
        </span>
      </button>
      {projeto && (
        <a className="linha-anotacoes link-projeto" href={projeto} target="_blank" rel="noreferrer">
          <span>💬 Discutir no Claude</span>
          <span className="min">abre o projeto do livro</span>
        </a>
      )}

      <section className="tempo">
        <h2>Quanto tempo você tem agora?</h2>
        <div className="fichas">
          {TEMPOS.map((t) => (
            <button key={t} className={`ficha ${minutos === t ? 'escolhida' : ''}`} onClick={() => setMinutos(t)}>
              {t} min
            </button>
          ))}
        </div>
        {previa && minutos && (
          <div className="previa">
            {previa.itens.length === 0 ? (
              <p>Nada para estudar agora: sem unidades novas e sem revisões. Volte amanhã.</p>
            ) : (
              <>
                <ul>
                  {(() => {
                    const rev = previa.itens.filter((x) => x.tipo === 'revisao').length;
                    const novas = previa.itens.flatMap((x) => (x.tipo === 'unidade' ? [x.unidade] : []));
                    return (
                      <>
                        {rev > 0 && (
                          <li>
                            {rev} {rev === 1 ? 'questão' : 'questões'} de revisão
                          </li>
                        )}
                        {novas.map((u) => (
                          <li key={u.id}>
                            {u.tipo === 'aplicacao' ? 'Aplicação: ' : ''}
                            {u.titulo.replace(/^Aplicação: /, '')} <span className="min">{u.minutos} min</span>
                          </li>
                        ))}
                      </>
                    );
                  })()}
                </ul>
                {previa.cursoConcluido && <p className="nota">As unidades disponíveis acabaram: a sessão é só de revisão.</p>}
                <button className="primario" onClick={() => onComecar(previa, minutos)}>
                  Começar · cerca de {previa.estimativa} min
                </button>
              </>
            )}
          </div>
        )}
      </section>

      <section className="mapa">
        <h2>Mapa do curso</h2>
        {curso.capitulos.map((cap) => (
          <div key={cap.numero} className={`capitulo ${cap.pendente ? 'pendente' : ''}`}>
            <button className="cap-titulo" onClick={() => !cap.pendente && setAberto(aberto === cap.numero ? null : cap.numero)} disabled={cap.pendente}>
              <span className="num">{cap.numero}</span>
              <span className="nome">
                {cap.titulo}
                {cap.pendente ? <em>aguardando digitalização</em> : <em>{cap.unidades.filter((u) => prog.unidades[u.id]).length}/{cap.unidades.length} unidades</em>}
              </span>
            </button>
            {aberto === cap.numero &&
              cap.blocos.map((b) => (
                <div key={b.id} className="bloco">
                  <h3>{b.titulo}</h3>
                  {cap.unidades
                    .filter((u) => u.bloco === b.id)
                    .map((u) => (
                      <button key={u.id} className={`linha-unidade ${prog.unidades[u.id] ? 'feita' : ''} ${u.tipo}`} onClick={() => avulsa(u)}>
                        <span className="marca">{prog.unidades[u.id] ? '✓' : u.tipo === 'aplicacao' ? '◆' : '○'}</span>
                        <span className="t">{u.titulo}</span>
                        <span className="min">{u.minutos} min</span>
                      </button>
                    ))}
                </div>
              ))}
          </div>
        ))}
        <p className="nota">Tocar numa unidade abre só ela (para estudar fora da ordem ou reler).</p>
      </section>

      {reflexoes.length > 0 && (
        <section className="reflexoes">
          <details>
            <summary>Suas reflexões ({reflexoes.length})</summary>
            {reflexoes.map((u) => (
              <div key={u.id} className="reflexao-salva">
                <div className="rotulo">{u.titulo}</div>
                <p className="pergunta">{u.reflexao}</p>
                <p>{prog.reflexoes[u.id].texto}</p>
              </div>
            ))}
          </details>
        </section>
      )}
      {curso.fonte && <p className="fonte">Fonte: {curso.fonte}</p>}
    </div>
  );
}
