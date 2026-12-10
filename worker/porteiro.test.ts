import { describe, expect, it } from 'vitest';
import worker from './index';
import { progressoVazio, type Progresso } from '../src/sessao/progresso';

// Ambiente falso: senhas, contador de erros e um cofre em memória por nome.
function ambiente() {
  const cofres = new Map<string, Progresso>();
  const env = {
    SENHA: 'senha-do-andre',
    SENHA_BIA: 'senha-da-bia',
    PORTEIROS: { idFromName: (n: string) => n, get: () => ({ situacao: async () => 0, errou: async () => 7, acertou: async () => {} }) },
    PROGRESSOS: {
      idFromName: (n: string) => n,
      get: (n: string) => ({
        ler: async () => cofres.get(n) ?? progressoVazio(),
        combinar: async (p: Progresso) => (cofres.set(n, p), p),
      }),
    },
    ASSETS: { fetch: async () => new Response('app') },
  };
  return { env: env as never, cofres };
}

async function entrar(env: never, senha: string) {
  const r = await worker.fetch(
    new Request('https://x.dev/api/entrar', { method: 'POST', body: new URLSearchParams({ senha, volta: '/' }) }),
    env,
  );
  const cookies = r.headers.getSetCookie();
  return { r, cookie: cookies.map((c) => c.split(';')[0]).join('; '), cookies };
}

const comProgresso = (marca: string): Progresso => ({ ...progressoVazio(), cursos: { [marca]: { unidades: {}, questoes: {}, reflexoes: {}, sessoes: [] } } }) as Progresso;

describe('porteiro com uma senha por pessoa', () => {
  it('cada senha leva ao seu próprio progresso', async () => {
    const { env, cofres } = ambiente();
    const andre = await entrar(env, 'senha-do-andre');
    const bia = await entrar(env, 'senha-da-bia');
    expect(andre.r.status).toBe(303);
    expect(andre.cookies.some((c) => c.startsWith('concitus_pessoa=andre'))).toBe(true);
    expect(bia.cookies.some((c) => c.startsWith('concitus_pessoa=bia'))).toBe(true);

    const put = (cookie: string, p: Progresso) =>
      worker.fetch(new Request('https://x.dev/api/progresso', { method: 'PUT', headers: { Cookie: cookie }, body: JSON.stringify(p) }), env);
    expect((await put(bia.cookie, comProgresso('da-bia'))).status).toBe(200);
    expect((await put(andre.cookie, comProgresso('do-andre'))).status).toBe(200);
    expect(Object.keys(cofres.get('bia')!.cursos)).toEqual(['da-bia']);
    expect(Object.keys(cofres.get('principal')!.cursos)).toEqual(['do-andre']);
  });

  it('senha errada não entra; sem sessão, a API recusa', async () => {
    const { env } = ambiente();
    const { r } = await entrar(env, 'chute');
    expect(r.status).toBe(401);
    const api = await worker.fetch(new Request('https://x.dev/api/progresso'), env);
    expect(api.status).toBe(401);
  });

  it('o cookie de uma pessoa não serve trocando o nome para outra', async () => {
    const { env } = ambiente();
    const { cookie } = await entrar(env, 'senha-da-bia');
    const falso = cookie.replace('concitus_sessao=bia.', 'concitus_sessao=andre.');
    const r = await worker.fetch(new Request('https://x.dev/api/progresso', { headers: { Cookie: falso } }), env);
    expect(r.status).toBe(401);
  });

  it('aparelhos do André que entraram antes continuam valendo, no cofre dele', async () => {
    const { env, cofres } = ambiente();
    cofres.set('principal', comProgresso('antigo'));
    // cookie no formato antigo: "exp.assinatura", assinado só com a senha do André
    const exp = Math.floor(Date.now() / 1000) + 3600;
    const enc = new TextEncoder();
    const k = await crypto.subtle.importKey('raw', enc.encode('concitus-sessao:senha-do-andre'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(String(exp))))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const r = await worker.fetch(new Request('https://x.dev/api/progresso', { headers: { Cookie: `concitus_sessao=${exp}.${sig}` } }), env);
    expect(r.status).toBe(200);
    expect(Object.keys(((await r.json()) as Progresso).cursos)).toEqual(['antigo']);
  });
});
