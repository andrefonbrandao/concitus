// Uma questão de múltipla escolha. As alternativas aparecem embaralhadas a cada vez,
// para que a revisão teste o conteúdo e não a posição da resposta.
import { useMemo, useState } from 'react';
import type { Questao } from '../conteudo/tipos';

function embaralhar(n: number): number[] {
  const ordem = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ordem[i], ordem[j]] = [ordem[j], ordem[i]];
  }
  return ordem;
}

const LETRAS = ['A', 'B', 'C', 'D'];

export function QuestaoCartao({
  questao,
  rotulo,
  onResponder,
  onSeguir,
}: {
  questao: Questao;
  rotulo?: string;
  onResponder: (acertou: boolean) => void;
  onSeguir: () => void;
}) {
  const ordem = useMemo(() => embaralhar(questao.alternativas.length), [questao.id]);
  const [escolha, setEscolha] = useState<number | null>(null);
  const respondida = escolha !== null;
  const acertou = escolha === questao.correta;

  const escolher = (original: number) => {
    if (respondida) return;
    setEscolha(original);
    onResponder(original === questao.correta);
  };

  return (
    <div className="questao">
      {rotulo && <div className="rotulo">{rotulo}</div>}
      <p className="enunciado">{questao.enunciado}</p>
      <div className="alternativas">
        {ordem.map((original, pos) => {
          const classe = !respondida
            ? ''
            : original === questao.correta
              ? 'certa'
              : original === escolha
                ? 'errada'
                : 'apagada';
          return (
            <button key={original} className={`alternativa ${classe}`} onClick={() => escolher(original)} disabled={respondida}>
              <span className="letra">{LETRAS[pos]}</span>
              <span>{questao.alternativas[original]}</span>
            </button>
          );
        })}
      </div>
      {respondida && (
        <div className={`retorno ${acertou ? 'ok' : 'nao'}`}>
          <strong>{acertou ? 'Certo.' : 'Não foi dessa vez.'}</strong> {questao.explicacao}
          <button className="primario" onClick={onSeguir}>
            Continuar
          </button>
        </div>
      )}
    </div>
  );
}
