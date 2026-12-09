// Estudo de uma unidade: leitura → questões → (nas aplicações) reflexão.
import { useState } from 'react';
import type { Unidade } from '../conteudo/tipos';
import { QuestaoCartao } from './QuestaoCartao';
import { Texto } from './Texto';

type Fase = { tipo: 'leitura' } | { tipo: 'questao'; i: number } | { tipo: 'reflexao' };

export function UnidadeEstudo({
  unidade,
  contexto,
  reflexaoInicial,
  onResposta,
  onReflexao,
  onConcluir,
}: {
  unidade: Unidade;
  contexto: string;
  reflexaoInicial?: string;
  onResposta: (questaoId: string, acertou: boolean) => void;
  onReflexao: (texto: string) => void;
  onConcluir: () => void;
}) {
  const [fase, setFase] = useState<Fase>({ tipo: 'leitura' });
  const [reflexao, setReflexao] = useState(reflexaoInicial ?? '');
  const total = unidade.questoes.length;

  const depoisDaQuestao = (i: number) => {
    if (i + 1 < total) setFase({ tipo: 'questao', i: i + 1 });
    else if (unidade.reflexao) setFase({ tipo: 'reflexao' });
    else onConcluir();
  };

  return (
    <article className={`unidade ${unidade.tipo}`}>
      <header>
        <div className="rotulo">
          {unidade.tipo === 'aplicacao' ? 'Aplicação' : 'Unidade'} · {contexto} · p. {unidade.paginas}
        </div>
        <h2>{unidade.titulo}</h2>
      </header>

      {fase.tipo === 'leitura' && (
        <>
          <Texto paragrafos={unidade.texto} />
          <button className="primario" onClick={() => (total ? setFase({ tipo: 'questao', i: 0 }) : unidade.reflexao ? setFase({ tipo: 'reflexao' }) : onConcluir())}>
            {total ? `Responder ${total === 1 ? 'a questão' : `as ${total} questões`}` : 'Continuar'}
          </button>
        </>
      )}

      {fase.tipo === 'questao' && (
        <>
          <details className="reler">
            <summary>Reler o texto</summary>
            <Texto paragrafos={unidade.texto} />
          </details>
          <QuestaoCartao
            key={unidade.questoes[fase.i].id}
            questao={unidade.questoes[fase.i]}
            rotulo={`Questão ${fase.i + 1} de ${total}`}
            onResponder={(ok) => onResposta(unidade.questoes[fase.i].id, ok)}
            onSeguir={() => depoisDaQuestao(fase.i)}
          />
        </>
      )}

      {fase.tipo === 'reflexao' && (
        <div className="reflexao">
          <div className="rotulo">Para pensar</div>
          <p className="enunciado">{unidade.reflexao}</p>
          <textarea
            value={reflexao}
            onChange={(e) => setReflexao(e.target.value)}
            placeholder="Escreva, se quiser. Fica guardado só para você."
            rows={5}
          />
          <button
            className="primario"
            onClick={() => {
              if (reflexao.trim() && reflexao !== reflexaoInicial) onReflexao(reflexao.trim());
              onConcluir();
            }}
          >
            {reflexao.trim() ? 'Guardar e continuar' : 'Pular e continuar'}
          </button>
        </div>
      )}
    </article>
  );
}
