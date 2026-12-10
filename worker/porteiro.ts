// Porteiro do Concitus (adaptado do Vide): o app inteiro só abre com a senha.
//
// Cada pessoa tem a sua senha, guardada como segredo do Worker (painel do Cloudflare):
// SENHA é a do André e SENHA_BIA a da Bia. A senha digitada diz quem está entrando, e cada
// pessoa tem o seu próprio progresso. Sem nenhuma senha cadastrada, o porteiro fica desligado.
// Depois de entrar, o aparelho recebe um cookie assinado que vale um ano e diz de quem é a
// sessão; trocar a senha de alguém invalida os aparelhos dessa pessoa.
import { DurableObject } from 'cloudflare:workers';

const COOKIE = 'concitus_sessao';
/** Cookie legível pelo app, só para ele saber qual cópia local usar (quem decide o acesso é o COOKIE assinado). */
const COOKIE_PESSOA = 'concitus_pessoa';
const UM_ANO = 365 * 24 * 3600;
const MAX_ERROS = 8;
const BLOQUEIO_MS = 15 * 60_000;

export interface EnvPorteiro {
  SENHA?: string;
  SENHA_BIA?: string;
  PORTEIROS: DurableObjectNamespace<Porteiro>;
}

/** Quem usa o app. `cofre` é o nome do registro de progresso no servidor ("principal" é o do André, desde o início). */
export const PESSOAS = [
  { id: 'andre', senha: 'SENHA', cofre: 'principal' },
  { id: 'bia', senha: 'SENHA_BIA', cofre: 'bia' },
] as const;
export type Pessoa = (typeof PESSOAS)[number];

function senhaDe(env: EnvPorteiro, p: Pessoa): string | undefined {
  return env[p.senha] || undefined;
}

function porteiroLigado(env: EnvPorteiro): boolean {
  return PESSOAS.some((p) => senhaDe(env, p));
}

const enc = new TextEncoder();
const b64url = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function chave(senha: string): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', enc.encode(`concitus-sessao:${senha}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function assinar(senha: string, pessoa: string, exp: number): Promise<string> {
  const msg = `${pessoa}.${exp}`;
  return `${msg}.${b64url(await crypto.subtle.sign('HMAC', await chave(senha), enc.encode(msg)))}`;
}

/** Formato antigo (só "exp.assinatura"), dos aparelhos do André que entraram antes das senhas separadas. */
async function assinarAntigo(senha: string, exp: number): Promise<string> {
  return `${exp}.${b64url(await crypto.subtle.sign('HMAC', await chave(senha), enc.encode(String(exp))))}`;
}

/** Comparação em tempo constante (não revela quantas letras acertou). */
function iguais(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

/** De quem é a sessão deste aparelho (ou null, se não há sessão válida). */
async function donoDaSessao(req: Request, env: EnvPorteiro): Promise<Pessoa | null> {
  const c = (req.headers.get('Cookie') ?? '').split(/;\s*/).find((x) => x.startsWith(`${COOKIE}=`));
  const v = c?.slice(COOKIE.length + 1) ?? '';
  const partes = v.split('.');
  if (partes.length === 2) {
    const exp = Number(partes[0]);
    const andre = PESSOAS[0];
    const senha = senhaDe(env, andre);
    if (!senha || !exp || exp * 1000 < Date.now()) return null;
    return iguais(v, await assinarAntigo(senha, exp)) ? andre : null;
  }
  if (partes.length !== 3) return null;
  const pessoa = PESSOAS.find((p) => p.id === partes[0]);
  const exp = Number(partes[1]);
  const senha = pessoa && senhaDe(env, pessoa);
  if (!pessoa || !senha || !exp || exp * 1000 < Date.now()) return null;
  return iguais(v, await assinar(senha, pessoa.id, exp)) ? pessoa : null;
}

/**
 * Quem está usando o app. Com o porteiro desligado (nenhuma senha cadastrada), é o André.
 * Devolve null quando é preciso entrar com a senha.
 */
export async function quemEsta(req: Request, env: EnvPorteiro): Promise<Pessoa | null> {
  if (!porteiroLigado(env)) return PESSOAS[0];
  return donoDaSessao(req, env);
}

/** Endereços que continuam abertos (só os arquivos visuais do app, para a tela de senha). */
export function enderecoAberto(url: URL): boolean {
  const p = url.pathname;
  return /^\/[^/]+\.(png|svg|ico|webmanifest)$/.test(p);
}

function paginaEntrar(url: URL, aviso = ''): Response {
  const volta = url.searchParams.get('volta') ?? `${url.pathname}${url.search}`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Concitus — entrar</title>
<meta name="robots" content="noindex"><link rel="icon" href="/concitus-icone.svg">
<style>:root{--fundo:#f3efe6;--tinta:#2b2a4c}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--fundo);color:var(--tinta);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:16px}
form{background:#fff;border-radius:18px;padding:28px 26px;width:min(380px,100%);box-shadow:0 10px 40px rgba(0,0,0,.08);display:flex;flex-direction:column;gap:12px}
h1{margin:0;font-size:24px}p{margin:0;color:#4a5550;line-height:1.5}input{font:inherit;font-size:17px;padding:12px;border:1.5px solid #c9d0c8;border-radius:10px}
button{font:inherit;font-weight:800;font-size:16px;padding:12px;border:none;border-radius:999px;background:#2b2a4c;color:#fff;cursor:pointer}.aviso{color:#b5492b;font-weight:600}</style></head>
<body><form method="post" action="/api/entrar"><h1>Concitus</h1><p>Digite a sua senha para entrar neste aparelho. Cada pessoa tem a sua senha e o seu progresso. O aparelho fica lembrado por um ano.</p>
${aviso ? `<p class="aviso">${aviso}</p>` : ''}<input type="password" name="senha" autocomplete="current-password" aria-label="Senha" autofocus required>
<input type="hidden" name="volta" value="${volta.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}"><button>Entrar</button></form></body></html>`;
  return new Response(html, { status: aviso ? 401 : 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}

/** A tela de senha, no lugar do app (para quem ainda não entrou neste aparelho). */
export function telaDeEntrada(url: URL): Response {
  return paginaEntrar(url);
}

/** POST /api/entrar (senha) e /api/sair. */
export async function tratarEntrada(req: Request, env: EnvPorteiro, url: URL): Promise<Response> {
  if (url.pathname === '/api/sair') {
    const h = new Headers({ Location: '/' });
    h.append('Set-Cookie', `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
    h.append('Set-Cookie', `${COOKIE_PESSOA}=; Path=/; Max-Age=0; Secure; SameSite=Lax`);
    return new Response(null, { status: 303, headers: h });
  }
  if (req.method !== 'POST') return new Response('Método não permitido', { status: 405 });
  if (!porteiroLigado(env)) return new Response(null, { status: 303, headers: { Location: '/' } });
  const form = await req.formData().catch(() => null);
  const tentativa = String(form?.get('senha') ?? '');
  let volta = String(form?.get('volta') ?? '/');
  if (!volta.startsWith('/') || volta.startsWith('//')) volta = '/';
  const ip = req.headers.get('CF-Connecting-IP') ?? 'sem-ip';
  const porteiro = env.PORTEIROS.get(env.PORTEIROS.idFromName(`ip:${ip}`));
  const bloqueio = await porteiro.situacao();
  if (bloqueio) return paginaEntrar(new URL(`${url.origin}/?volta=${encodeURIComponent(volta)}`), `Muitas tentativas erradas. Tente de novo em ${bloqueio} minutos.`);
  const resumo = async (x: string) => b64url(await crypto.subtle.digest('SHA-256', enc.encode(x)));
  const tentado = await resumo(tentativa);
  let quem: Pessoa | null = null;
  for (const p of PESSOAS) {
    const senha = senhaDe(env, p);
    if (senha && iguais(tentado, await resumo(senha))) quem = p;
  }
  if (!quem) {
    const restam = await porteiro.errou();
    return paginaEntrar(
      new URL(`${url.origin}/?volta=${encodeURIComponent(volta)}`),
      restam > 0 ? `Senha errada. Restam ${restam} ${restam === 1 ? 'tentativa' : 'tentativas'} antes de um bloqueio de 15 minutos.` : 'Senha errada. Bloqueado por 15 minutos.',
    );
  }
  await porteiro.acertou();
  const exp = Math.floor(Date.now() / 1000) + UM_ANO;
  const h = new Headers({ Location: volta });
  h.append('Set-Cookie', `${COOKIE}=${await assinar(senhaDe(env, quem)!, quem.id, exp)}; Path=/; Max-Age=${UM_ANO}; HttpOnly; Secure; SameSite=Lax`);
  h.append('Set-Cookie', `${COOKIE_PESSOA}=${quem.id}; Path=/; Max-Age=${UM_ANO}; Secure; SameSite=Lax`);
  return new Response(null, { status: 303, headers: h });
}

/** Conta os erros de senha de um endereço de internet (IP) e bloqueia por 15 minutos depois de 8. */
export class Porteiro extends DurableObject {
  async situacao(): Promise<number> {
    const f = (await this.ctx.storage.get<{ n: number; ate: number }>('f')) ?? { n: 0, ate: 0 };
    return f.ate > Date.now() ? Math.ceil((f.ate - Date.now()) / 60_000) : 0;
  }
  async errou(): Promise<number> {
    const f = (await this.ctx.storage.get<{ n: number; ate: number }>('f')) ?? { n: 0, ate: 0 };
    const n = f.n + 1;
    if (n >= MAX_ERROS) {
      await this.ctx.storage.put('f', { n: 0, ate: Date.now() + BLOQUEIO_MS });
      return 0;
    }
    await this.ctx.storage.put('f', { n, ate: 0 });
    return MAX_ERROS - n;
  }
  async acertou(): Promise<void> {
    await this.ctx.storage.delete('f');
  }
}
