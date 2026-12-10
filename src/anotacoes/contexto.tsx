// Onde o estudante está agora (unidade, etapa, questão), para ligar a anotação ao ponto certo.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { EtapaAnotacao } from '../sessao/progresso';

export interface Local {
  cursoId?: string;
  unidadeId?: string;
  etapa: EtapaAnotacao;
  questaoId?: string;
}

const GERAL: Local = { etapa: 'geral' };

const Ctx = createContext<{ local: Local; definir: (l: Local) => void }>({ local: GERAL, definir: () => {} });

export function ProvedorLocal({ children }: { children: ReactNode }) {
  const [local, definir] = useState<Local>(GERAL);
  return <Ctx.Provider value={{ local, definir }}>{children}</Ctx.Provider>;
}

export const useLocal = () => useContext(Ctx).local;

/** Marca o ponto atual enquanto o componente está na tela. */
export function useMarcarLocal(l: Local) {
  const { definir } = useContext(Ctx);
  const chave = `${l.cursoId}|${l.unidadeId}|${l.etapa}|${l.questaoId}`;
  useEffect(() => {
    definir(l);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);
}

export const ROTULO_ETAPA: Record<EtapaAnotacao, string> = {
  licao: 'Lição',
  livro: 'Texto do livro',
  questao: 'Questão',
  revisao: 'Revisão',
  reflexao: 'Reflexão',
  geral: 'Geral',
};

export const ROTULO_TIPO = { duvida: 'Dúvida', consideracao: 'Consideração', ponderacao: 'Ponderação' } as const;

/** Componente sem visual que marca o ponto atual (útil onde não dá para chamar o hook). */
export function MarcaLocal(props: Local) {
  useMarcarLocal(props);
  return null;
}
