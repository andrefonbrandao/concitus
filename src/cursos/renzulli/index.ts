// Curso: Renzulli — os três anéis e a Tríade de Enriquecimento (com foco em estimular a criança em casa).
// Base: Renzulli (2004), artigo traduzido na revista Educação (PUCRS). Tipos I e II: Renzulli & Reis (2010).
// O texto das fontes não é copiado para o app: cada unidade indica onde ler no PDF publicado.
import type { Curso } from '../../conteudo/tipos';
import { parte1 } from './parte1';
import { parte2 } from './parte2';
import { parte3 } from './parte3';

export const cursoRenzulli: Curso = {
  id: 'renzulli',
  capa: '/capas/renzulli.svg',
  // mesmo projeto do livro AHSD: Renzulli é aprofundamento do mesmo estudo
  projetoClaude: { andre: 'https://claude.ai/project/01a265bd-41a3-7280-be76-5a37f037b7b6' },
  titulo: 'Renzulli: os três anéis e a Tríade',
  subtitulo: 'Como identificar sem rotular e como estimular, adaptado para casa',
  fonte: 'Renzulli, J. S. O que é esta coisa chamada superdotação, e como a desenvolvemos? Educação (PUCRS), v. 27, n. 1, p. 75–131, 2004.',
  rotuloCapitulo: 'Parte',
  fontesExternas: {
    artigo: {
      titulo: 'O que é esta coisa chamada superdotação, e como a desenvolvemos? Uma retrospectiva de vinte e cinco anos',
      referencia: 'Joseph S. Renzulli. Educação (PUCRS), Porto Alegre, ano XXVII, n. 1 (52), p. 75–131, jan./abr. 2004. Trad. Susana G. Pérez Barrera Pérez.',
      url: 'https://www.marilia.unesp.br/Home/Extensao/papah/o-que-e-esta-coisa-chamada-superdotacao.pdf',
      deslocamento: 74,
    },
    sem2010: {
      titulo: 'The Schoolwide Enrichment Model: A Focus on Student Strengths and Interests (em inglês)',
      referencia: 'Joseph S. Renzulli e Sally M. Reis. Gifted Education International, 26(2&3), 2010. Versão do Renzulli Center (UConn), páginas 1–18.',
      url: 'https://gifted.media.uconn.edu/wp-content/uploads/sites/961/2024/02/The-Schoolwide-Enrichment-Model_A-Focus-on-Student-Strengths-and-Interests.pdf',
      deslocamento: 0,
    },
  },
  capitulos: [
    {
      numero: 1,
      titulo: 'Fase 1 — Quem: os dois tipos de superdotação e os três anéis',
      blocos: [
        { id: 'r1-b1', capitulo: 1, titulo: 'Por que identificar' },
        { id: 'r1-b2', capitulo: 1, titulo: 'Os três anéis em detalhe' },
        { id: 'r1-b3', capitulo: 1, titulo: 'Identificar pela ação' },
      ],
      unidades: parte1,
    },
    {
      numero: 2,
      titulo: 'Fase 2 — Como estimular: a Tríade de Enriquecimento',
      blocos: [
        { id: 'r2-b1', capitulo: 2, titulo: 'Os três tipos de enriquecimento' },
        { id: 'r2-b2', capitulo: 2, titulo: 'Como se aprende no Tipo III' },
      ],
      unidades: parte2,
    },
    {
      numero: 3,
      titulo: 'Fase 3 — Organizar: o Modelo de Enriquecimento para Toda a Escola',
      blocos: [{ id: 'r3-b1', capitulo: 3, titulo: 'Maré alta, portfólio, compactação e clusters' }],
      unidades: parte3,
    },
  ],
};
