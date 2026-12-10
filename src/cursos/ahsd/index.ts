// Curso: Altas Habilidades e Superdotação — Abordagem Multidisciplinar (Manole).
// Capítulos sem unidades ficam "pendentes" até serem digitalizados e escritos.
import type { Capitulo, Curso, TextoFonte } from '../../conteudo/tipos';
import { unidadesA } from './cap01a';
import { unidadesB } from './cap01b';
// Texto original dos caps. 1, 3 e 7, extraído por OCR do PDF digitalizado por André (uso pessoal, app privado).
import fonteCap01 from './fonte-cap01.json';
import fonteCap03 from './fonte-cap03.json';
import fonteCap07 from './fonte-cap07.json';
import { blocosCap03, unidadesCap03 } from './cap03';
import { blocosCap07, unidadesCap07 } from './cap07';

const pendente = (numero: number, titulo: string, autoria: string): Capitulo => ({ numero, titulo, autoria, pendente: true, blocos: [], unidades: [] });

export const cursoAhsd: Curso = {
  id: 'ahsd',
  corCapa: '#7a2e3a',
  titulo: 'Altas Habilidades e Superdotação',
  subtitulo: 'Abordagem Multidisciplinar',
  fonte: 'Daiane Simão e Jefferson Soares da Silva (eds.). Manole.',
  capitulos: [
    {
      numero: 1,
      titulo: 'Superdotação no cenário brasileiro: consensos e controvérsias',
      autoria: 'Angela Virgolim',
      fonte: fonteCap01 as TextoFonte,
      blocos: [
        { id: 'c1-b1', capitulo: 1, titulo: 'O que é inteligência' },
        { id: 'c1-b2', capitulo: 1, titulo: 'A definição legal e os Três Anéis' },
        { id: 'c1-b3', capitulo: 1, titulo: 'Genes, cérebro e ambiente' },
        { id: 'c1-b4', capitulo: 1, titulo: 'Identificação' },
        { id: 'c1-b5', capitulo: 1, titulo: 'Aspectos socioemocionais' },
        { id: 'c1-b6', capitulo: 1, titulo: 'Mitos e realidades' },
        { id: 'c1-b7', capitulo: 1, titulo: 'Educação inclusiva e considerações finais' },
      ],
      unidades: [...unidadesA, ...unidadesB],
    },
    pendente(2, 'Identificação da superdotação e dupla excepcionalidade no contexto da psiquiatria', 'Caio Gibaile Soares Silva'),
    {
      numero: 3,
      titulo: 'Arquitetura genética na superdotação',
      autoria: 'Daiane Simão, Barbara Luisa Fermino',
      fonte: fonteCap03 as TextoFonte,
      blocos: blocosCap03,
      unidades: unidadesCap03,
    },
    pendente(4, 'Aspectos neuropsicológicos na avaliação da superdotação', "Terezinha Adriana D'Oliveira Custodio, Wyllyan Jukoski Camargo"),
    pendente(5, 'Alterações sensoriais nas altas habilidades e superdotação', 'Thais Caroline Pereira'),
    pendente(6, 'Aspectos psicológicos da superdotação', 'Andressa R. de Queiroz Zanini'),
    {
      numero: 7,
      titulo: 'Parentalidade, vínculo e educação emocional na superdotação',
      autoria: 'Luciana Deutscher',
      fonte: fonteCap07 as TextoFonte,
      blocos: blocosCap07,
      unidades: unidadesCap07,
    },
    pendente(8, 'Psicoterapias aplicadas à superdotação e altas habilidades', 'Jefferson Soares da Silva, Eva Reda Moussa Mansour'),
    pendente(9, 'Aspectos educacionais: identificação e adaptação curricular', 'Poliana Souza'),
    pendente(10, 'Afetividade e sexualidade na superdotação: intensidade, vulnerabilidade e criação de sentido', 'Daiane Simão, Jefferson Soares da Silva'),
    pendente(11, 'Nenhum gênio é funcional: estética e colapso no sujeito superdotado', 'Octávio Augusto Ferreira Soares'),
  ],
};
