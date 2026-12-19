// Uma sessão de estudo: percorre os itens montados (revisões e unidades) com o relógio no topo.
import { useEffect, useRef, useState } from 'react';
import { trecho } from '../conteudo/leitura';
import type { Curso, Unidade } from '../conteudo/tipos';
import { capituloDa } from '../cursos';
import type { Sessao } from '../sessao/montar';
import { hojeLocal, responder, type ProgressoCurso } from '../sessao/progresso';
import { MarcaLocal } from '../anotacoes/contexto';
import { QuestaoCartao } from './QuestaoCartao';
import { UnidadeEstudo } from './UnidadeEstudo';

export interface Resumo {
  segundos: number;
  minutosPlanejados: number;
  unidades: number;
  revisoes: number;
  acertos: number;
  respostas: number;
}

export function contextoDaUnidade(curso: Curso, u: Unidade): string {
  const cap = curso.capitulos.find((c) => c.numero === u.capitulo);
  const bloco = cap?.blocos.find((b) => b.id === u.bloco);
  return `${curso.rotuloCapitulo ?? 'Cap.'} ${u.capitulo}${bloco ? ` · ${bloco.titulo}` : ''}`;
}

const relogio = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function SessaoTela({
  curso,
  sessao,
  minutos,
  prog,
  alterar,
  onFim,
}: {
  curso: Curso;
  sessao: Sessao;
  minutos: number;
  prog: ProgressoCurso;
  alterar: (fn: (c: ProgressoCurso) => ProgressoCurso) => void;
  onFim: (r: Resumo) => void;
}) {
  const [i, setI] = useState(0);
  const [segundos, setSegundos] = useState(0);
  const contagem = useRef({ unidades: 0, revisoes: 0, acertos: 0, respostas: 0 });
  const inicio = useRef(new Date().toISOString());

  useEffect(() => {
    const t = window.setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, []);

  const registrarResposta = (questaoId: string, acertou: boolean) => {
    contagem.current.respostas++;
    if (acertou) contagem.current.acertos++;
    const agora = new Date();
    alterar((c) => ({ ...c, questoes: { ...c.questoes, [questaoId]: responder(c.questoes[questaoId], acertou, hojeLocal(agora), agora.toISOString()) } }));
  };

  const encerrar = () => {
    const r = { segundos, minutosPlanejados: minutos, ...contagem.current };
    if (r.respostas > 0 || r.unidades > 0) {
      alterar((c) => ({
        ...c,
        sessoes: [
          ...c.sessoes,
          { id: `${inicio.current}-${Math.random().toString(36).slice(2, 7)}`, inicio: inicio.current, minutos: Math.max(1, Math.round(segundos / 60)), unidades: r.unidades, revisoes: r.revisoes },
        ],
      }));
    }
    onFim(r);
  };

  const proximo = () => (i + 1 < sessao.itens.length ? setI(i + 1) : encerrar());
  const item = sessao.itens[i];
  const passou = segundos > minutos * 60;

  return (
    <div className="sessao">
      <div className="barra-sessao">
        <button className="discreto" onClick={encerrar}>
          Encerrar
        </button>
        <div className="passos" aria-label={`Item ${i + 1} de ${sessao.itens.length}`}>
          {sessao.itens.map((it, k) => (
            <span key={k} className={`passo ${it.tipo} ${k < i ? 'feito' : k === i ? 'atual' : ''}`} />
          ))}
        </div>
        <div className={`relogio ${passou ? 'passou' : ''}`}>
          {relogio(segundos)} <span>/ {minutos} min</span>
        </div>
      </div>

      {item.tipo === 'revisao' ? (
        <div className="cartao">
          <MarcaLocal unidadeId={item.unidade.id} etapa="revisao" questaoId={item.questao.id} />
          <QuestaoCartao
            key={`r${i}-${item.questao.id}`}
            questao={item.questao}
            rotulo={`Revisão · ${item.unidade.titulo}`}
            onResponder={(ok) => {
              contagem.current.revisoes++;
              registrarResposta(item.questao.id, ok);
            }}
            onSeguir={proximo}
          />
        </div>
      ) : (
        <div className="cartao">
          <UnidadeEstudo
            key={`u${i}-${item.unidade.id}`}
            unidade={item.unidade}
            original={trecho(capituloDa(curso, item.unidade), item.unidade)}
            pastaFiguras={curso.id}
            externa={
              item.unidade.leituraExterna && curso.fontesExternas?.[item.unidade.leituraExterna.fonte]
                ? { fonte: curso.fontesExternas[item.unidade.leituraExterna.fonte], leitura: item.unidade.leituraExterna }
                : undefined
            }
            contexto={contextoDaUnidade(curso, item.unidade)}
            reflexaoInicial={prog.reflexoes[item.unidade.id]?.texto}
            onResposta={registrarResposta}
            onReflexao={(texto) => alterar((c) => ({ ...c, reflexoes: { ...c.reflexoes, [item.unidade.id]: { texto, em: new Date().toISOString() } } }))}
            onConcluir={() => {
              contagem.current.unidades++;
              const id = item.unidade.id;
              alterar((c) => (c.unidades[id] ? c : { ...c, unidades: { ...c.unidades, [id]: { concluida: new Date().toISOString() } } }));
              proximo();
            }}
          />
        </div>
      )}
      {passou && <p className="aviso-tempo">O tempo planejado acabou. Pode terminar este item com calma, ou encerrar: tudo o que você respondeu já está salvo.</p>}
    </div>
  );
}
