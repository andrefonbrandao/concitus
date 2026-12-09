// A estante: todos os cursos do app. Para criar um curso novo, faça uma pasta em src/cursos/
// (veja a de "ahsd" como modelo) e acrescente-o aqui.
import type { Curso, Unidade } from '../conteudo/tipos';
import { cursoAhsd } from './ahsd';

export const CURSOS: Curso[] = [cursoAhsd];

export const cursoPorId = (id: string): Curso | undefined => CURSOS.find((c) => c.id === id);

/** Todas as unidades do curso, na ordem de estudo. */
export const unidadesDoCurso = (c: Curso): Unidade[] => c.capitulos.flatMap((cap) => cap.unidades);
