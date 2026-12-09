# Concitus

App de estudo em sessões curtas. A profundidade é sempre a da fonte; o tempo disponível decide **quantas** unidades entram na sessão.

- **Unidade**: um recorte estreito da fonte (4–5 min), com texto e 2–3 questões.
- **Aplicação**: fecha cada bloco com uma situação prática e uma reflexão.
- **Sessão**: você escolhe 5, 10, 15, 20, 30, 45 ou 60 min. Cerca de 30% do tempo vai para revisões vencidas, e o resto para as próximas unidades, na ordem.
- **Revisão espaçada**: errou, a questão volta amanhã; acertou, volta em 3, 7, 14, 30 e 60 dias.
- **Progresso**: fica salvo no aparelho e no servidor (Durable Object), e é combinado entre o celular e o computador.

## Acrescentar um curso

1. Crie a pasta `src/cursos/<id>/` usando `src/cursos/ahsd/` como modelo.
2. Escreva as unidades (formato em `src/conteudo/tipos.ts`). **Nunca mude o `id` de uma questão já publicada**, porque a revisão dela está ligada a esse id.
3. Registre o curso em `src/cursos/index.ts`.
4. Rode `npm test` e `npm run build`.

## Publicar (Cloudflare)

O Cloudflare roda `npm run build` e publica a pasta `dist` com o `worker/index.ts` (configuração em `wrangler.jsonc`).

- A senha é o segredo **`SENHA`** do Worker (painel do Cloudflare → Settings → Variables and Secrets). Sem ele, o app abre para qualquer pessoa.

## Comandos

- `npm run dev`: abre o app localmente (sem o servidor; o progresso fica só no navegador).
- `npm test`: confere o conteúdo, o montador de sessão e a revisão.
- `npm run build`: confere os tipos e gera o site.
