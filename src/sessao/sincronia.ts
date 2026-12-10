// Guarda o progresso no aparelho e no servidor.
// Cada mudança vai primeiro para o aparelho (funciona sem internet) e depois para o servidor,
// que junta com o que já tem e devolve a versão combinada.
import { ehProgresso, juntar, progressoVazio, type Progresso } from './progresso';

/**
 * Cada pessoa tem a sua cópia no aparelho. Quem é vem do cookie "concitus_pessoa", que o servidor
 * grava ao entrar com a senha. O André usa a chave original (sem sufixo), para não perder nada.
 */
export function pessoaAtual(): string {
  try {
    const m = document.cookie.match(/(?:^|;\s*)concitus_pessoa=([a-z]+)/);
    return m ? m[1] : 'andre';
  } catch {
    return 'andre';
  }
}

export function chaveLocal(pessoa = pessoaAtual()): string {
  return pessoa === 'andre' ? 'estudo:progresso' : `estudo:progresso:${pessoa}`;
}

export function lerLocal(): Progresso {
  try {
    const bruto = localStorage.getItem(chaveLocal());
    const x = bruto ? JSON.parse(bruto) : null;
    return ehProgresso(x) ? x : progressoVazio();
  } catch {
    return progressoVazio();
  }
}

export function gravarLocal(p: Progresso): void {
  try {
    localStorage.setItem(chaveLocal(), JSON.stringify(p));
  } catch {
    /* sem espaço ou modo privado: segue só com o servidor */
  }
}

export type EstadoSincronia = 'ok' | 'enviando' | 'sem-conexao';

/** Envia o progresso ao servidor e devolve a versão combinada (ou null, se não conseguiu). */
export async function sincronizar(p: Progresso): Promise<Progresso | null> {
  try {
    const r = await fetch('/api/progresso', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
      credentials: 'same-origin',
    });
    if (!r.ok) return null;
    const x = await r.json();
    return ehProgresso(x) ? juntar(p, x) : null;
  } catch {
    return null;
  }
}
