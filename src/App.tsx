// Concitus: estante de cursos → curso (tempo de hoje) → sessão → resumo.
import { useMemo, useState } from 'react';
import { AnotacoesTela } from './anotacoes/AnotacoesTela';
import { BotaoAnotar, FolhaAnotacao } from './anotacoes/FolhaAnotacao';
import { CURSOS, cursoPorId, estanteDe, unidadesDoCurso } from './cursos';
import { LEMA, NOME } from './marca';
import { pessoaAtual } from './sessao/sincronia';
import { montarSessao, type Sessao } from './sessao/montar';
import { cursoVazio, hojeLocal, type Anotacao } from './sessao/progresso';
import { useProgresso } from './sessao/useProgresso';
import { CursoTela } from './telas/CursoTela';
import { SessaoTela, type Resumo } from './telas/SessaoTela';

type Tela =
  | { tipo: 'estante' }
  | { tipo: 'curso'; cursoId: string }
  | { tipo: 'sessao'; cursoId: string; sessao: Sessao; minutos: number; chave: number }
  | { tipo: 'fim'; cursoId: string; resumo: Resumo }
  | { tipo: 'anotacoes'; cursoId: string };

const umSo = CURSOS.length === 1;

export function App() {
  const { prog, alterar, sincronia } = useProgresso();
  const [tela, setTela] = useState<Tela>(umSo ? { tipo: 'curso', cursoId: CURSOS[0].id } : { tipo: 'estante' });
  const curso = useMemo(() => ('cursoId' in tela ? cursoPorId(tela.cursoId) : undefined), [tela]);
  const progCurso = (curso && prog.cursos[curso.id]) ?? cursoVazio();
  const [anotando, setAnotando] = useState(false);
  // Na estante, a anotação vai para o primeiro curso (enquanto só há um).
  const cursoDaAnotacao = curso ?? CURSOS[0];
  const guardarAnotacao = (a: Anotacao) => alterar(cursoDaAnotacao.id, (c) => ({ ...c, anotacoes: { ...(c.anotacoes ?? {}), [a.id]: a } }));

  const extra =
    tela.tipo === 'anotacoes' ? null : (
      <>
        {!anotando && <BotaoAnotar onClick={() => setAnotando(true)} />}
        {anotando && (
          <FolhaAnotacao
            curso={cursoDaAnotacao}
            onFechar={() => setAnotando(false)}
            onSalvar={(a) => {
              guardarAnotacao(a);
              setAnotando(false);
            }}
          />
        )}
      </>
    );

  const topo = (
    <header className="topo">
      <button className="marca" onClick={() => setTela(umSo ? { tipo: 'curso', cursoId: CURSOS[0].id } : { tipo: 'estante' })}>
        <img src="/concitus-icone.svg" alt="" width={28} height={28} />
        {NOME}
      </button>
      <span className={`sincronia ${sincronia}`} title="Progresso salvo no servidor">
        {sincronia === 'ok' ? 'salvo' : sincronia === 'enviando' ? 'salvando…' : 'sem conexão: salvo no aparelho'}
      </span>
    </header>
  );

  if (tela.tipo === 'sessao' && curso)
    return (
      <div className="app">
        {topo}
        {extra}
        <SessaoTela
          key={tela.chave}
          curso={curso}
          sessao={tela.sessao}
          minutos={tela.minutos}
          prog={progCurso}
          alterar={(fn) => alterar(curso.id, fn)}
          onFim={(resumo) => setTela({ tipo: 'fim', cursoId: curso.id, resumo })}
        />
      </div>
    );

  if (tela.tipo === 'fim' && curso) {
    const r = tela.resumo;
    const mais = () => {
      const s = montarSessao(unidadesDoCurso(curso), progCurso, 5, hojeLocal());
      if (s.itens.length) setTela({ tipo: 'sessao', cursoId: curso.id, sessao: s, minutos: 5, chave: Date.now() });
      else setTela({ tipo: 'curso', cursoId: curso.id });
    };
    return (
      <div className="app">
        {topo}
        {extra}
        <div className="fim cartao">
          <h1>Sessão concluída</h1>
          <div className="numeros">
            <div>
              <strong>{Math.max(1, Math.round(r.segundos / 60))}</strong>
              <span>min</span>
            </div>
            <div>
              <strong>{r.unidades}</strong>
              <span>{r.unidades === 1 ? 'unidade' : 'unidades'}</span>
            </div>
            <div>
              <strong>{r.respostas ? `${r.acertos}/${r.respostas}` : '—'}</strong>
              <span>acertos</span>
            </div>
          </div>
          {r.respostas > r.acertos && <p className="nota">As questões que você errou voltam amanhã, na revisão.</p>}
          <button className="primario" onClick={mais}>
            Tenho mais 5 minutos
          </button>
          <button className="secundario" onClick={() => setTela({ tipo: 'curso', cursoId: curso.id })}>
            Voltar ao curso
          </button>
        </div>
      </div>
    );
  }

  if (tela.tipo === 'anotacoes' && curso)
    return (
      <div className="app">
        {topo}
        <AnotacoesTela curso={curso} prog={progCurso} onAlterar={guardarAnotacao} onVoltar={() => setTela({ tipo: 'curso', cursoId: curso.id })} />
      </div>
    );

  if (tela.tipo === 'curso' && curso)
    return (
      <div className="app">
        {topo}
        {extra}
        <CursoTela
          curso={curso}
          prog={progCurso}
          mostrarVoltar={!umSo}
          onVoltar={() => setTela({ tipo: 'estante' })}
          onAnotacoes={() => setTela({ tipo: 'anotacoes', cursoId: curso.id })}
          onComecar={(sessao, minutos) => setTela({ tipo: 'sessao', cursoId: curso.id, sessao, minutos, chave: Date.now() })}
        />
      </div>
    );

  return (
    <div className="app">
      {topo}
      {extra}
      <div className="estante">
        <p className="lema">{LEMA}</p>
        {estanteDe(pessoaAtual()).map((c) => {
          const us = unidadesDoCurso(c);
          const p = prog.cursos[c.id] ?? cursoVazio();
          const feitas = us.filter((u) => p.unidades[u.id]).length;
          return (
            <button key={c.id} className="livro" onClick={() => setTela({ tipo: 'curso', cursoId: c.id })}>
              {c.capa ? (
                <img className="capa" src={c.capa} alt="" />
              ) : (
                <span className="capa tipografica" style={{ background: c.corCapa ?? 'var(--tinta)' }} aria-hidden="true">
                  <b>{c.titulo}</b>
                  {c.subtitulo && <i>{c.subtitulo}</i>}
                </span>
              )}
              <span className="dados-livro">
                <strong>{c.titulo}</strong>
                {c.subtitulo && <span>{c.subtitulo}</span>}
                <span className="min">
                  {feitas}/{us.length} unidades
                </span>
              </span>
            </button>
          );
        })}
        <p className="quem">
          Entrou como {NOMES[pessoaAtual()] ?? pessoaAtual()}. <a href="/api/sair">Sair deste aparelho</a>
        </p>
      </div>
    </div>
  );
}

const NOMES: Record<string, string> = { andre: 'André', bia: 'Bia' };
