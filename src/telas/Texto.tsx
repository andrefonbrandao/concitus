// Mostra os parágrafos das unidades: **negrito** e linhas "- " como lista.
import type { ReactNode } from 'react';

function negrito(t: string): ReactNode[] {
  return t.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
    parte.startsWith('**') && parte.endsWith('**') ? <strong key={i}>{parte.slice(2, -2)}</strong> : <span key={i}>{parte}</span>,
  );
}

export function Texto({ paragrafos }: { paragrafos: string[] }) {
  const blocos: ReactNode[] = [];
  let lista: string[] = [];
  const fecharLista = () => {
    if (lista.length) {
      blocos.push(
        <ul key={`l${blocos.length}`}>
          {lista.map((item, i) => (
            <li key={i}>{negrito(item)}</li>
          ))}
        </ul>,
      );
      lista = [];
    }
  };
  for (const p of paragrafos) {
    if (p.startsWith('- ')) lista.push(p.slice(2));
    else {
      fecharLista();
      blocos.push(<p key={`p${blocos.length}`}>{negrito(p)}</p>);
    }
  }
  fecharLista();
  return <div className="texto">{blocos}</div>;
}
