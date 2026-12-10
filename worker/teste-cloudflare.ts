// Substituto mínimo de "cloudflare:workers" para rodar os testes do Worker fora do Cloudflare.
export class DurableObject<E = unknown> {
  ctx: unknown;
  env: E;
  constructor(ctx: unknown, env: E) {
    this.ctx = ctx;
    this.env = env;
  }
}
