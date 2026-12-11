// "Discutir no Claude": copia as anotações em aberto como texto e abre o projeto do curso no Claude.
import { useState } from 'react';
import type { Curso } from '../conteudo/tipos';
import { estadoDa, type ProgressoCurso } from '../sessao/progresso';
import { pessoaAtual } from '../sessao/sincronia';
import { textoParaClaude } from './texto';

export function BotaoDiscutir({ curso, prog, className }: { curso: Curso; prog: ProgressoCurso; className: string }) {
  const projeto = curso.projetoClaude?.[pessoaAtual()] ?? 'https://claude.ai/new';
  const abertas = Object.values(prog.anotacoes ?? {}).filter((a) => !a.apagada && estadoDa(a) === 'aberta');
  const [aviso, setAviso] = useState('');
  const [manual, setManual] = useState<string | null>(null);

  const aoTocar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!abertas.length) return; // sem anotações, só abre o projeto
    const texto = textoParaClaude(curso, abertas);
    if (!navigator.clipboard?.writeText) {
      e.preventDefault();
      setManual(texto);
      return;
    }
    // A cópia começa no próprio toque (exigência do iPhone); o link abre em seguida.
    navigator.clipboard.writeText(texto).then(
      () => setAviso(`${abertas.length} ${abertas.length === 1 ? 'anotação copiada' : 'anotações copiadas'}: cole na conversa do Claude.`),
      () => setManual(texto),
    );
  };

  return (
    <>
      <a className={className} href={projeto} target="_blank" rel="noreferrer" onClick={aoTocar}>
        <span>💬 Discutir no Claude</span>
        <span className="min">{abertas.length ? `copia ${abertas.length} em aberto e abre o projeto` : 'abre o projeto'}</span>
      </a>
      {aviso && <p className="aviso-copia">{aviso}</p>}
      {manual !== null && (
        <div className="veu" onClick={() => setManual(null)}>
          <div className="folha" onClick={(e) => e.stopPropagation()}>
            <div className="folha-topo">
              <strong>Copie o texto</strong>
              <button className="discreto" onClick={() => setManual(null)}>
                Fechar
              </button>
            </div>
            <p className="nota">Não consegui copiar sozinho neste aparelho. Selecione tudo, copie e depois abra o Claude.</p>
            <textarea readOnly rows={10} value={manual} onFocus={(e) => e.currentTarget.select()} />
            <a className="primario botao" href={projeto} target="_blank" rel="noreferrer">
              Abrir o Claude
            </a>
          </div>
        </div>
      )}
    </>
  );
}
