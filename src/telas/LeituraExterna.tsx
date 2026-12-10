// Etapa "ler no original" quando o texto está numa publicação on-line: diz onde ler e abre o PDF na página.
import type { FonteExterna, LeituraExterna as Leitura } from '../conteudo/tipos';

export function LeituraExternaCartao({ fonte, leitura }: { fonte: FonteExterna; leitura: Leitura }) {
  const paginaPdf = Math.max(1, leitura.paginaInicial - fonte.deslocamento);
  const link = `${fonte.url}#page=${paginaPdf}`;
  return (
    <div className="leitura-externa">
      <div className="rotulo">Leia no original · cerca de {leitura.minutos} min</div>
      <p className="fonte-titulo">{fonte.titulo}</p>
      <p className="ref">{fonte.referencia}</p>
      <div className="onde">
        <strong>p. {leitura.paginas}</strong>
        <span>{leitura.recorte}</span>
      </div>
      <a className="primario botao-link" href={link} target="_blank" rel="noopener noreferrer">
        Abrir o PDF na p. {leitura.paginaInicial} ↗
      </a>
      <p className="nota">No computador, o PDF abre direto na página. No celular, alguns leitores abrem no início: vá até a p. {leitura.paginaInicial} (página {paginaPdf} do arquivo).</p>
    </div>
  );
}
