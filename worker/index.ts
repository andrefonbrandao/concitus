// Concitus no Cloudflare: Worker com os arquivos do app + um Durable Object que guarda o progresso.
// Tudo passa pelo porteiro (senha). Cada pessoa tem o seu documento de progresso, combinado a cada envio.
import { DurableObject } from 'cloudflare:workers';
import { ehProgresso, juntar, progressoVazio, type Progresso } from '../src/sessao/progresso';
import { enderecoAberto, quemEsta, telaDeEntrada, tratarEntrada, type EnvPorteiro } from './porteiro';
export { Porteiro } from './porteiro';

export interface Env extends EnvPorteiro {
  PROGRESSOS: DurableObjectNamespace<Cofre>;
  ASSETS: Fetcher;
}

/** O progresso tem poucas dezenas de KB; acima disso, algo está errado. */
const TAMANHO_MAXIMO = 2 * 1024 * 1024;

const json = (x: unknown, status = 200) =>
  new Response(JSON.stringify(x), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/entrar' || url.pathname === '/api/sair') return tratarEntrada(req, env, url);

    const quem = enderecoAberto(url) ? null : await quemEsta(req, env);
    const bloqueado = !enderecoAberto(url) && !quem;

    if (url.pathname === '/api/progresso') {
      if (!quem) return json({ erro: 'Entre com a senha.' }, 401);
      const cofre = env.PROGRESSOS.get(env.PROGRESSOS.idFromName(quem.cofre));
      if (req.method === 'GET') return json(await cofre.ler());
      if (req.method === 'PUT') {
        const origem = req.headers.get('Origin');
        if (origem && new URL(origem).host !== url.host) return json({ erro: 'Origem não permitida' }, 403);
        const texto = await req.text();
        if (texto.length > TAMANHO_MAXIMO) return json({ erro: 'Grande demais' }, 413);
        let corpo: unknown;
        try {
          corpo = JSON.parse(texto);
        } catch {
          return json({ erro: 'JSON inválido' }, 400);
        }
        if (!ehProgresso(corpo)) return json({ erro: 'Formato inválido' }, 400);
        return json(await cofre.combinar(corpo));
      }
      return json({ erro: 'Método não permitido' }, 405);
    }
    if (url.pathname.startsWith('/api/')) return json({ erro: 'Não encontrado' }, 404);

    if (bloqueado) return telaDeEntrada(url);
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;

/** Guarda o documento de progresso. Cada envio é combinado com o que já existe (nada se perde). */
export class Cofre extends DurableObject<Env> {
  async ler(): Promise<Progresso> {
    return (await this.ctx.storage.get<Progresso>('progresso')) ?? progressoVazio();
  }
  async combinar(novo: Progresso): Promise<Progresso> {
    const atual = await this.ler();
    const resultado = juntar(novo, atual);
    await this.ctx.storage.put('progresso', resultado);
    return resultado;
  }
}
