// Etapa "ler no original" quando o texto está numa publicação on-line: diz onde ler e abre o PDF na página.
import { localizacao, type FonteExterna, type LeituraExterna as Leitura } from '../conteudo/tipos';

export function LeituraExternaCartao({ fonte, leitura }: { fonte: FonteExterna; leitura: Leitura }) {
  const inicio = leitura.paginaInicial;
  const paginaPdf = inicio === undefined ? undefined : Math.max(1, inicio - (fonte.deslocamento ?? 0));
  const link = paginaPdf === undefined ? fonte.url : `${fonte.url}#page=${paginaPdf}`;
  return (
    <div className="leitura-externa">
      <div className="rotulo">Leia no original · cerca de {leitura.minutos} min</div>
      <p className="fonte-titulo">{fonte.titulo}</p>
      <p className="ref">{fonte.referencia}</p>
      <div className="onde">
        <strong>{localizacao(leitura.paginas)}</strong>
        <span>{leitura.recorte}</span>
      </div>
      <a className="primario botao-link" href={link} target="_blank" rel="noopener noreferrer">
        {inicio === undefined ? 'Abrir o original ↗' : `Abrir o PDF na p. ${inicio} ↗`}
      </a>
      {inicio !== undefined && (
        <p className="nota">No computador, o PDF abre direto na página. No celular, alguns leitores abrem no início: vá até a p. {inicio} (página {paginaPdf} do arquivo).</p>
      )}
    </div>
  );
}
