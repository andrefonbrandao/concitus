// Curso: A lógica do Cisne Negro (Nassim Nicholas Taleb).
// Por ora, a Parte I até o cap. 3 (pp. 27–69), digitalizada por André. Os demais capítulos ficam "pendentes".
import type { Capitulo, Curso, TextoFonte } from '../../conteudo/tipos';
// Texto original dos caps. 1 a 3, transcrito das fotos das páginas (uso pessoal, app privado).
import fonteCap01 from './fonte-cap01.json';
import fonteCap02 from './fonte-cap02.json';
import fonteCap03 from './fonte-cap03.json';
import { blocosCap01, unidadesCap01 } from './cap01';
import { blocosCap02, unidadesCap02 } from './cap02';
import { blocosCap03, unidadesCap03 } from './cap03';

const pendente = (numero: number, titulo: string): Capitulo => ({ numero, titulo, pendente: true, blocos: [], unidades: [] });

export const cursoCisneNegro: Curso = {
  id: 'cisne-negro',
  corCapa: '#1d1f24',
  titulo: 'A lógica do Cisne Negro',
  subtitulo: 'O impacto do altamente improvável',
  fonte: 'Nassim Nicholas Taleb. Objetiva, edição revista e ampliada.',
  capitulos: [
    {
      numero: 1,
      titulo: 'A aprendizagem de um cético empírico (com a abertura da Parte I)',
      fonte: fonteCap01 as TextoFonte,
      blocos: blocosCap01,
      unidades: unidadesCap01,
    },
    {
      numero: 2,
      titulo: 'O Cisne Negro de Ievguênia',
      fonte: fonteCap02 as TextoFonte,
      blocos: blocosCap02,
      unidades: unidadesCap02,
    },
    {
      numero: 3,
      titulo: 'O especulador e a prostituta',
      fonte: fonteCap03 as TextoFonte,
      blocos: blocosCap03,
      unidades: unidadesCap03,
    },
    // Títulos dos caps. 5 a 9 tirados do resumo da Parte I (p. 28); conferir quando forem digitalizados.
    pendente(4, '1001 dias, ou como não ser um otário'),
    pendente(5, 'O erro de confirmação'),
    pendente(6, 'A falácia narrativa'),
    pendente(7, 'Como as emoções atrapalham nossas deduções'),
    pendente(8, 'O problema das evidências silenciosas'),
    pendente(9, 'A falácia de construir conhecimento a partir dos jogos'),
  ],
};
