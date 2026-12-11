// Mostra o trecho do texto original, com a marca da página do livro sempre que ela muda.
import type { ReactNode } from 'react';
import type { ParagrafoFonte } from '../conteudo/tipos';

export function Original({ paragrafos, pasta = 'ahsd' }: { paragrafos: ParagrafoFonte[]; pasta?: string }) {
  const saida: ReactNode[] = [];
  let pagina = -1;
  let itens: ParagrafoFonte[] = [];
  const fecharItens = () => {
    if (itens.length) {
      saida.push(
        <ul key={`l${itens[0].id}`}>
          {itens.map((p) => (
            <li key={p.id}>{p.texto}</li>
          ))}
        </ul>,
      );
      itens = [];
    }
  };
  for (const p of paragrafos) {
    if (p.pagina !== pagina) {
      fecharItens();
      pagina = p.pagina;
      saida.push(
        <div key={`pg${p.id}`} className="marca-pagina">
          p. {p.pagina}
        </div>,
      );
    }
    if (p.tipo === 'item') {
      itens.push(p);
      continue;
    }
    fecharItens();
    if (p.tipo === 'titulo') saida.push(<h3 key={p.id}>{p.texto}</h3>);
    else if (p.tipo === 'subtitulo') saida.push(<h4 key={p.id}>{p.texto}</h4>);
    else if (p.tipo === 'figura')
      saida.push(
        <figure key={p.id} className="figura">
          <a href={`/figuras/${pasta}/${p.imagem}`} target="_blank" rel="noreferrer" title="Abrir em tamanho maior">
            <img src={`/figuras/${pasta}/${p.imagem}`} alt={p.legenda ?? ''} loading="lazy" />
          </a>
          {p.legenda && <figcaption>{p.legenda}</figcaption>}
          {p.texto && (
            <details>
              <summary>Ver o conteúdo como texto</summary>
              <p>{p.texto}</p>
            </details>
          )}
        </figure>,
      );
    else if (p.tipo === 'citacao') saida.push(<blockquote key={p.id}>{p.texto}</blockquote>);
    else saida.push(<p key={p.id}>{p.texto}</p>);
  }
  fecharItens();
  return <div className="original">{saida}</div>;
}
