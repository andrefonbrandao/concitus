import { defineConfig, mergeConfig } from 'vitest/config';
import vite from './vite.config.ts';

// Nos testes, o módulo do Cloudflare é trocado por uma versão mínima (ver worker/teste-cloudflare.ts).
export default mergeConfig(
  vite,
  defineConfig({ test: { alias: { 'cloudflare:workers': new URL('./worker/teste-cloudflare.ts', import.meta.url).pathname } } }),
);
