// Estudo de uma unidade: (i) lição → (ii) leitura do original → (iii) questões → (nas aplicações) reflexão.
import { useEffect, useState } from 'react';
import { localizacao, type FonteExterna, type LeituraExterna, type ParagrafoFonte, type Unidade } from '../conteudo/tipos';
import { LeituraExternaCartao } from './LeituraExterna';
import { MarcaLocal } from '../anotacoes/contexto';
import { Original } from './Original';
import { QuestaoCartao } from './QuestaoCartao';
import { Texto } from './Texto';

type Fase = { tipo: 'leitura' } | { tipo: 'original' } | { tipo: 'questao'; i: number } | { tipo: 'reflexao' };

export function UnidadeEstudo({
  unidade,
  original,
  externa,
  pastaFiguras,
  contexto,
  reflexaoInicial,
  onResposta,
  onReflexao,
  onConcluir,
}: {
  unidade: Unidade;
  /** Trecho do texto original (vazio quando a unidade não tem). */
  original: ParagrafoFonte[];
  /** Leitura numa publicação on-line (quando não há trecho dentro do app). */
  externa?: { fonte: FonteExterna; leitura: LeituraExterna };
  /** Pasta das figuras do curso em public/figuras/ (o id do curso). */
  pastaFiguras?: string;
  contexto: string;
  reflexaoInicial?: string;
  onResposta: (questaoId: string, acertou: boolean) => void;
  onReflexao: (texto: string) => void;
  onConcluir: () => void;
}) {
  const [fase, setFase] = useState<Fase>({ tipo: 'leitura' });
  const [reflexao, setReflexao] = useState(reflexaoInicial ?? '');
  const total = unidade.questoes.length;
  const temLeitura = original.length > 0 || !!externa;
  // Cada etapa começa do topo da tela.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [fase.tipo]);

  const aposOriginal = () => (total ? setFase({ tipo: 'questao', i: 0 }) : unidade.reflexao ? setFase({ tipo: 'reflexao' }) : onConcluir());

  const depoisDaQuestao = (i: number) => {
    if (i + 1 < total) setFase({ tipo: 'questao', i: i + 1 });
    else if (unidade.reflexao) setFase({ tipo: 'reflexao' });
    else onConcluir();
  };

  return (
    <article className={`unidade ${unidade.tipo}`}>
      <MarcaLocal
        unidadeId={unidade.id}
        etapa={fase.tipo === 'leitura' ? 'licao' : fase.tipo === 'original' ? 'livro' : fase.tipo === 'questao' ? 'questao' : 'reflexao'}
        questaoId={fase.tipo === 'questao' ? unidade.questoes[fase.i].id : undefined}
      />
      <header>
        <div className="rotulo">
          {unidade.tipo === 'aplicacao' ? 'Aplicação' : 'Unidade'} · {contexto} · {localizacao(unidade.paginas)}
        </div>
        <h2>{unidade.titulo}</h2>
      </header>

      {fase.tipo === 'leitura' && (
        <>
          <div className="etapas">
            <span className="ativa">1 · Lição</span>
            {temLeitura && <span>2 · {externa ? 'Original' : 'Texto do livro'}</span>}
            <span>{temLeitura ? 3 : 2} · Questões</span>
          </div>
          <Texto paragrafos={unidade.texto} />
          {temLeitura ? (
            <button className="primario" onClick={() => setFase({ tipo: 'original' })}>
              {externa ? 'Ler o trecho no original' : 'Ler o trecho no livro'}
            </button>
          ) : (
            <button className="primario" onClick={aposOriginal}>
              {total ? `Responder ${total === 1 ? 'a questão' : `as ${total} questões`}` : 'Continuar'}
            </button>
          )}
        </>
      )}

      {fase.tipo === 'original' && (
        <>
          <div className="etapas">
            <span>1 · Lição</span>
            <span className="ativa">2 · {externa ? 'Original' : 'Texto do livro'}</span>
            <span>3 · Questões</span>
          </div>
          {externa ? <LeituraExternaCartao fonte={externa.fonte} leitura={externa.leitura} /> : <Original paragrafos={original} pasta={pastaFiguras} />}
          <button className={externa ? 'secundario' : 'primario'} onClick={aposOriginal}>
            {externa ? 'Já li · ' : ''}
            {total ? `Responder ${total === 1 ? 'a questão' : `as ${total} questões`}` : 'Continuar'}
          </button>
          <button className="secundario" onClick={() => setFase({ tipo: 'leitura' })}>
            Voltar à lição
          </button>
        </>
      )}

      {fase.tipo === 'questao' && (
        <>
          <details className="reler">
            <summary>Reler a lição</summary>
            <Texto paragrafos={unidade.texto} />
          </details>
          {original.length > 0 && (
            <details className="reler">
              <summary>Reler o trecho do livro</summary>
              <Original paragrafos={original} pasta={pastaFiguras} />
            </details>
          )}
          {externa && (
            <details className="reler">
              <summary>Onde ler no original</summary>
              <LeituraExternaCartao fonte={externa.fonte} leitura={externa.leitura} />
            </details>
          )}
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
