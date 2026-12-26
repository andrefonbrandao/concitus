// Curso: a relevância da questão federal no STJ — os primeiros meses do regime.
// Base: Salomão e Gajardoni, Migalhas de Peso, 23/12/2026. O texto não é copiado: cada unidade indica onde ler.
// O que vem da Lei 15.484/2026, da notícia sobre os ritos ou do Claude aparece como "Complemento" ou "Leitura crítica".
import type { Curso } from '../../conteudo/tipos';
import { parte1 } from './parte1';
import { parte2 } from './parte2';
import { parte3 } from './parte3';

export const cursoRelevanciaStj: Curso = {
  id: 'relevancia-stj',
  visivelPara: ['andre'],
  corCapa: '#1f3a4d',
  titulo: 'Relevância no STJ: os primeiros capítulos',
  subtitulo: 'Filtro de recursos ou fábrica de precedentes?',
  fonte: 'Luis Felipe Salomão e Fernando da Fonseca Gajardoni. Os primeiros capítulos da relevância da questão de Direito Federal no STJ. Migalhas de Peso, 23 dez. 2026.',
  rotuloCapitulo: 'Parte',
  fontesExternas: {
    artigo: {
      titulo: 'Os primeiros capítulos da relevância da questão de Direito Federal no STJ',
      referencia: 'Luis Felipe Salomão e Fernando da Fonseca Gajardoni. Migalhas de Peso, 23 dez. 2026.',
      url: 'https://www.migalhas.com.br/depeso/471172/primeiros-capitulos-da-relevancia-da-questao-de-direito-federal-no-stj',
    },
    lei: {
      titulo: 'Lei nº 15.484, de 4 de agosto de 2026',
      referencia: 'Regulamenta a relevância da questão federal e altera o CPC. Portal do Planalto.',
      url: 'https://planalto.gov.br/ccivil%5F03/_ato2023-2026/2026/lei/l15484.htm',
    },
  },
  capitulos: [
    { numero: 1, titulo: 'O regime e a aposta no precedente', blocos: [{ id: 'rq1-b1', capitulo: 1, titulo: 'Para que serve a relevância' }], unidades: parte1 },
    { numero: 2, titulo: 'O balanço de 2026: três caminhos', blocos: [{ id: 'rq2-b1', capitulo: 2, titulo: 'Tema negativo, reafirmação e rito bifásico' }], unidades: parte2 },
    { numero: 3, titulo: 'As metas de 2027 e o que falta provar', blocos: [{ id: 'rq3-b1', capitulo: 3, titulo: 'Metas, tecnologia e leitura crítica' }], unidades: parte3 },
  ],
};
