// A estante: todos os cursos do app. Para criar um curso novo, faça uma pasta em src/cursos/
// (veja a de "ahsd" como modelo) e acrescente-o aqui.
import { prepararCurso } from '../conteudo/leitura';
import type { Curso, Unidade } from '../conteudo/tipos';
import { cursoAhsd } from './ahsd';
import { cursoRenzulli } from './renzulli';
import { cursoCisneNegro } from './cisne-negro';
import { cursoRelevanciaStj } from './relevancia-stj';

export const CURSOS: Curso[] = [cursoAhsd, cursoRenzulli, cursoCisneNegro, cursoRelevanciaStj].map(prepararCurso);

/** Os cursos que a pessoa vê na estante. */
export const estanteDe = (pessoa: string): Curso[] => CURSOS.filter((c) => !c.visivelPara || c.visivelPara.includes(pessoa));

export const cursoPorId = (id: string): Curso | undefined => CURSOS.find((c) => c.id === id);

/** Todas as unidades do curso, na ordem de estudo. */
export const unidadesDoCurso = (c: Curso): Unidade[] => c.capitulos.flatMap((cap) => cap.unidades);

export const capituloDa = (c: Curso, u: Unidade) => c.capitulos.find((cap) => cap.numero === u.capitulo);
