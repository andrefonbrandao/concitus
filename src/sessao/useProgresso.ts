// Estado do progresso na tela: lê do aparelho, combina com o servidor e envia cada mudança.
import { useCallback, useEffect, useRef, useState } from 'react';
import { cursoVazio, juntar, type Progresso, type ProgressoCurso } from './progresso';
import { gravarLocal, lerLocal, sincronizar, type EstadoSincronia } from './sincronia';

export function useProgresso() {
  const [prog, setProg] = useState<Progresso>(() => lerLocal());
  const [sincronia, setSincronia] = useState<EstadoSincronia>('enviando');
  const atual = useRef(prog);
  const temporizador = useRef<number | undefined>(undefined);

  const enviar = useCallback(async () => {
    setSincronia('enviando');
    const combinado = await sincronizar(atual.current);
    if (combinado) {
      atual.current = juntar(atual.current, combinado);
      gravarLocal(atual.current);
      setProg(atual.current);
      setSincronia('ok');
    } else setSincronia('sem-conexao');
  }, []);

  // Ao abrir e ao voltar para o app (outro aparelho pode ter estudado), combina com o servidor.
  useEffect(() => {
    void enviar();
    const aoVoltar = () => document.visibilityState === 'visible' && void enviar();
    document.addEventListener('visibilitychange', aoVoltar);
    window.addEventListener('online', aoVoltar);
    return () => {
      document.removeEventListener('visibilitychange', aoVoltar);
      window.removeEventListener('online', aoVoltar);
    };
  }, [enviar]);

  /** Altera o progresso de um curso; grava no aparelho na hora e no servidor logo depois. */
  const alterar = useCallback(
    (cursoId: string, fn: (c: ProgressoCurso) => ProgressoCurso) => {
      const anterior = atual.current.cursos[cursoId] ?? cursoVazio();
      atual.current = { cursos: { ...atual.current.cursos, [cursoId]: fn(anterior) } };
      gravarLocal(atual.current);
      setProg(atual.current);
      window.clearTimeout(temporizador.current);
      temporizador.current = window.setTimeout(() => void enviar(), 1200);
    },
    [enviar],
  );

  return { prog, alterar, sincronia, sincronizarAgora: enviar };
}
