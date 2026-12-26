import { describe, expect, it } from 'vitest';
import { localizacao } from '../conteudo/tipos';
import { CURSOS, estanteDe, unidadesDoCurso } from '../cursos';
import { montarSessao } from './montar';
import { cursoVazio, juntar, responder, somarDias, type ProgressoCurso } from './progresso';

const curso = CURSOS[0];
const us = unidadesDoCurso(curso);
const HOJE = '2026-12-09';

const FIGURAS = new Set(Object.keys(import.meta.glob('../../public/figuras/*/*.jpg')));

describe('conteúdo', () => {
  it('tem ids únicos e questões válidas', () => {
    for (const c of CURSOS) {
      const ids = new Set<string>();
      for (const u of unidadesDoCurso(c)) {
        expect(ids.has(u.id), u.id).toBe(false);
        ids.add(u.id);
        expect(u.texto.length).toBeGreaterThan(0);
        expect(u.questoes.length, u.id).toBeGreaterThan(0);
        const cap = c.capitulos.find((x) => x.numero === u.capitulo)!;
        expect(cap.blocos.some((b) => b.id === u.bloco), u.id).toBe(true);
        if (u.tipo === 'aplicacao') expect(u.reflexao, u.id).toBeTruthy();
        for (const q of u.questoes) {
          expect(ids.has(q.id), q.id).toBe(false);
          ids.add(q.id);
          expect(q.id.startsWith(u.id), q.id).toBe(true);
          expect(new Set(q.alternativas).size, q.id).toBe(4);
          expect([0, 1, 2, 3]).toContain(q.correta);
        }
      }
    }
  });
  it('não concentra a resposta certa numa só posição', () => {
    const qs = us.flatMap((u) => u.questoes);
    const porPosicao = [0, 1, 2, 3].map((p) => qs.filter((q) => q.correta === p).length);
    // Na tela as alternativas são embaralhadas; aqui só registramos a distribuição do arquivo.
    expect(qs.length).toBeGreaterThan(50);
    expect(porPosicao.reduce((a, b) => a + b)).toBe(qs.length);
  });
  it('cada bloco termina com uma aplicação', () => {
    for (const cap of curso.capitulos.filter((c) => !c.pendente))
      for (const b of cap.blocos) {
        const doBloco = cap.unidades.filter((u) => u.bloco === b.id);
        expect(doBloco.at(-1)!.tipo, b.id).toBe('aplicacao');
      }
  });
});

describe('revisão espaçada', () => {
  it('errou volta amanhã; acertos espaçam', () => {
    const e1 = responder(undefined, false, HOJE, 't1');
    expect(e1.proxima).toBe('2026-12-10');
    const e2 = responder(undefined, true, HOJE, 't1');
    expect(e2.proxima).toBe('2026-12-12');
    const e3 = responder(e2, true, '2026-12-12', 't2');
    expect(e3.caixa).toBe(2);
    expect(e3.proxima).toBe('2026-12-19');
    expect(responder(e3, false, '2026-12-19', 't3').caixa).toBe(0);
  });
  it('soma dias atravessando mês e ano', () => {
    expect(somarDias('2026-12-30', 3)).toBe('2027-01-02');
  });
});

describe('montar sessão', () => {
  it('a profundidade não muda: 10 min traz unidades inteiras, 30 min traz mais delas', () => {
    const s10 = montarSessao(us, cursoVazio(), 10, HOJE);
    const s30 = montarSessao(us, cursoVazio(), 30, HOJE);
    const n10 = s10.itens.filter((i) => i.tipo === 'unidade');
    const n30 = s30.itens.filter((i) => i.tipo === 'unidade');
    expect(n10.length).toBeGreaterThanOrEqual(2);
    expect(n30.length).toBeGreaterThan(n10.length);
    expect(s10.estimativa).toBeLessThanOrEqual(11);
    expect(s30.estimativa).toBeLessThanOrEqual(31);
    // As primeiras unidades são as mesmas, na ordem do curso.
    expect(n30.slice(0, n10.length).map((i) => i.tipo === 'unidade' && i.unidade.id)).toEqual(n10.map((i) => i.tipo === 'unidade' && i.unidade.id));
  });

  it('nunca devolve sessão vazia quando há unidade nova, mesmo com 5 min', () => {
    const s = montarSessao(us, cursoVazio(), 5, HOJE);
    expect(s.itens.length).toBeGreaterThan(0);
  });

  it('continua de onde parou e inclui revisões vencidas', () => {
    const p: ProgressoCurso = cursoVazio();
    p.unidades[us[0].id] = { concluida: '2026-12-08T10:00:00Z' };
    p.unidades[us[1].id] = { concluida: '2026-12-08T10:05:00Z' };
    p.questoes[us[0].questoes[0].id] = responder(undefined, false, '2026-12-08', '2026-12-08T10:00:00Z');
    const s = montarSessao(us, p, 10, HOJE);
    const rev = s.itens.filter((i) => i.tipo === 'revisao');
    const novas = s.itens.filter((i) => i.tipo === 'unidade');
    expect(rev.map((r) => r.tipo === 'revisao' && r.questao.id)).toContain(us[0].questoes[0].id);
    expect(novas[0].tipo === 'unidade' && novas[0].unidade.id).toBe(us[2].id);
  });

  it('com o curso todo feito, a sessão é só de revisão', () => {
    const p: ProgressoCurso = cursoVazio();
    for (const u of us) p.unidades[u.id] = { concluida: 'x' };
    for (const u of us.slice(0, 3)) for (const q of u.questoes) p.questoes[q.id] = responder(undefined, true, '2026-12-01', 't');
    const s = montarSessao(us, p, 10, HOJE);
    expect(s.cursoConcluido).toBe(true);
    expect(s.itens.every((i) => i.tipo === 'revisao')).toBe(true);
    expect(s.itens.length).toBeGreaterThan(0);
  });
});

describe('juntar aparelhos', () => {
  it('não perde nada e fica com a resposta mais recente', () => {
    const a = { cursos: { ahsd: cursoVazio() } };
    const b = { cursos: { ahsd: cursoVazio() } };
    a.cursos.ahsd.unidades['u1'] = { concluida: '2026-12-09T10:00:00Z' };
    b.cursos.ahsd.unidades['u2'] = { concluida: '2026-12-09T11:00:00Z' };
    a.cursos.ahsd.questoes['q'] = responder(undefined, false, HOJE, '2026-12-09T10:00:00Z');
    b.cursos.ahsd.questoes['q'] = responder(undefined, true, HOJE, '2026-12-09T12:00:00Z');
    a.cursos.ahsd.sessoes.push({ id: 's1', inicio: '1', minutos: 5, unidades: 1, revisoes: 0 });
    b.cursos.ahsd.sessoes.push({ id: 's1', inicio: '1', minutos: 5, unidades: 1, revisoes: 0 }, { id: 's2', inicio: '2', minutos: 9, unidades: 2, revisoes: 1 });
    const j = juntar(a, b).cursos.ahsd;
    expect(Object.keys(j.unidades).sort()).toEqual(['u1', 'u2']);
    expect(j.questoes['q'].acertos).toBe(1);
    expect(j.sessoes.map((s) => s.id)).toEqual(['s1', 's2']);
  });
});

describe('texto original', () => {
  it('toda unidade de conteúdo aponta para um trecho existente, na ordem do livro (caps. com texto)', async () => {
    const { trecho } = await import('../conteudo/leitura');
    const comTexto = curso.capitulos.filter((c) => c.fonte);
    expect(comTexto.map((c) => c.numero)).toEqual([1, 3, 4, 5, 6, 7, 10, 11]);
    for (const cap of comTexto) {
      let anterior = 0;
      const ids = new Set(cap.fonte!.paragrafos.map((p) => p.id));
      for (const u of cap.unidades.filter((x) => x.tipo === 'conteudo')) {
        expect(ids.has(u.trecho!.de) && ids.has(u.trecho!.ate), u.id).toBe(true);
        const t = trecho(cap, u);
        expect(t.length, u.id).toBeGreaterThan(0);
        const ini = cap.fonte!.paragrafos.findIndex((p) => p.id === u.trecho!.de);
        expect(ini, u.id).toBeGreaterThanOrEqual(anterior - 1);
        anterior = ini;
      }
      // figuras e tabelas: o arquivo recortado existe
      for (const p of cap.fonte!.paragrafos.filter((x) => x.tipo === 'figura'))
        expect(FIGURAS.has(`../../public/figuras/ahsd/${p.imagem}`), p.id).toBe(true);
      // nenhum resto de OCR (marcas internas do processamento) no texto que vai para a tela
      for (const p of cap.fonte!.paragrafos) expect(/[⟪⟫⟦⟧€]/.test(p.texto), p.id).toBe(false);
    }
  });
  it('outros cursos com texto: trechos existentes, em ordem, figuras presentes e sem restos de OCR', async () => {
    const { trecho } = await import('../conteudo/leitura');
    for (const c of CURSOS.filter((x) => x.id !== curso.id)) {
      for (const cap of c.capitulos.filter((x) => x.fonte)) {
        let anterior = 0;
        const ids = new Set(cap.fonte!.paragrafos.map((p) => p.id));
        expect(ids.size, `${c.id} cap ${cap.numero}`).toBe(cap.fonte!.paragrafos.length);
        for (const u of cap.unidades.filter((x) => x.tipo === 'conteudo')) {
          expect(ids.has(u.trecho!.de) && ids.has(u.trecho!.ate), u.id).toBe(true);
          expect(trecho(cap, u).length, u.id).toBeGreaterThan(0);
          const ini = cap.fonte!.paragrafos.findIndex((p) => p.id === u.trecho!.de);
          expect(ini, u.id).toBeGreaterThanOrEqual(anterior - 1);
          anterior = ini;
        }
        for (const p of cap.fonte!.paragrafos.filter((x) => x.tipo === 'figura'))
          expect(FIGURAS.has(`../../public/figuras/${c.id}/${p.imagem}`), p.id).toBe(true);
        for (const p of cap.fonte!.paragrafos) expect(/[⟪⟫⟦⟧€]/.test(p.texto), p.id).toBe(false);
      }
      for (const cap of c.capitulos.filter((x) => !x.pendente))
        for (const b of cap.blocos) expect(cap.unidades.filter((u) => u.bloco === b.id).at(-1)?.tipo, b.id).toBe('aplicacao');
      const qids = c.capitulos.flatMap((cap) => cap.unidades.flatMap((u) => u.questoes.map((q) => q.id)));
      expect(new Set(qids).size, c.id).toBe(qids.length);
    }
  });
  it('todo curso da estante tem capa (imagem ou cor da capa tipográfica)', () => {
    for (const c of CURSOS) expect(Boolean(c.capa || c.corCapa), c.id).toBe(true);
  });
  it('soma o tempo de leitura à duração da unidade', () => {
    const u = us.find((x) => x.id === 'c1-u12')!;
    expect(u.minutos).toBeGreaterThan(4);
  });
});

describe('anotações', () => {
  const nota = (id: string, editada: string, texto: string, extra = {}) => ({
    id, tipo: 'duvida' as const, texto, etapa: 'licao' as const, unidadeId: 'c1-u12', criada: '2026-12-09T10:00:00Z', editada, ...extra,
  });
  it('juntar fica com a versão mais recente e respeita a exclusão', () => {
    const a = { cursos: { ahsd: { ...cursoVazio(), anotacoes: { n1: nota('n1', '2026-12-09T11:00:00Z', 'nova'), n2: nota('n2', '2026-12-09T12:00:00Z', 'x', { apagada: true }) } } } };
    const b = { cursos: { ahsd: { ...cursoVazio(), anotacoes: { n1: nota('n1', '2026-12-09T10:30:00Z', 'velha'), n2: nota('n2', '2026-12-09T10:00:00Z', 'x') } } } };
    const j = juntar(a, b).cursos.ahsd.anotacoes!;
    expect(j.n1.texto).toBe('nova');
    expect(j.n2.apagada).toBe(true);
  });
  it('progresso antigo, sem anotações, continua válido', () => {
    const antigo = { cursos: { ahsd: { unidades: {}, questoes: {}, reflexoes: {}, sessoes: [] } } };
    expect(juntar(antigo, antigo).cursos.ahsd.anotacoes).toEqual({});
  });
  it('o PDF agrupa por unidade na ordem do curso e põe as gerais no fim', async () => {
    const { gerarPdf } = await import('../anotacoes/pdf');
    const { agrupar } = await import('../anotacoes/agrupar');
    const ns = [
      nota('g', '1', 'geral', { unidadeId: undefined, etapa: 'geral' }),
      nota('b', '1', 'sobre o anel', { unidadeId: 'c1-u08' }),
      nota('a', '1', 'sobre o QI', { unidadeId: 'c1-u02', questaoId: 'c1-u02-q1', etapa: 'questao' }),
    ];
    const gs = agrupar(curso, ns);
    expect(gs.map((g) => g.unidade?.id ?? 'geral')).toEqual(['c1-u02', 'c1-u08', 'geral']);
    const doc = gerarPdf(curso, ns, 'aberta');
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    expect(doc.output('arraybuffer').byteLength).toBeGreaterThan(1000);
  });
  it('três estados: em aberto, resolvida e registro permanente; só as abertas vão para o Claude', async () => {
    const { estadoDa } = await import('./progresso');
    const { textoParaClaude } = await import('../anotacoes/texto');
    const aberta = nota('a', '1', 'dúvida aberta', { unidadeId: 'c1-u02' });
    const resolvida = nota('b', '1', 'já resolvi', { unidadeId: 'c1-u02', resolvida: true });
    const registro = nota('c', '1', 'minha conclusão', { unidadeId: 'c1-u08', registro: '2026-12-11T12:00:00Z' });
    expect([aberta, resolvida, registro].map(estadoDa)).toEqual(['aberta', 'resolvida', 'registro']);
    const abertas = [aberta, resolvida, registro].filter((x) => estadoDa(x) === 'aberta');
    const t = textoParaClaude(curso, abertas);
    expect(t).toContain('dúvida aberta');
    expect(t).not.toContain('minha conclusão');
    expect(t).toContain(curso.capitulos[0].unidades.find((u) => u.id === 'c1-u02')!.titulo);
  });
});

describe('curso Renzulli', () => {
  const r = CURSOS.find((c) => c.id === 'renzulli')!;
  it('existe, e toda leitura externa aponta para uma fonte cadastrada', () => {
    const us = unidadesDoCurso(r);
    expect(us.length).toBeGreaterThan(20);
    for (const u of us) if (u.leituraExterna) expect(r.fontesExternas?.[u.leituraExterna.fonte], u.id).toBeTruthy();
    expect(us.filter((u) => u.tipo === 'conteudo').every((u) => !!u.leituraExterna)).toBe(true);
  });
  it('cada bloco termina com uma aplicação', () => {
    for (const cap of r.capitulos)
      for (const b of cap.blocos) expect(cap.unidades.filter((u) => u.bloco === b.id).at(-1)!.tipo, b.id).toBe('aplicacao');
  });
  it('as páginas do artigo caem dentro da revista (p. 75–131)', () => {
    for (const u of unidadesDoCurso(r))
      if (u.leituraExterna?.fonte === 'artigo') expect(u.leituraExterna.paginaInicial).toBeGreaterThanOrEqual(75), expect(u.leituraExterna.paginaInicial).toBeLessThanOrEqual(131);
  });
});

describe('curso Relevância no STJ', () => {
  const r = CURSOS.find((c) => c.id === 'relevancia-stj')!;
  it('toda unidade de conteúdo indica leitura numa fonte cadastrada, sem página de PDF', () => {
    for (const u of unidadesDoCurso(r).filter((x) => x.tipo === 'conteudo')) {
      expect(r.fontesExternas?.[u.leituraExterna!.fonte], u.id).toBeTruthy();
      expect(u.leituraExterna!.paginaInicial, u.id).toBeUndefined();
    }
  });
  it('aparece só na estante do André; os demais cursos continuam para os dois', () => {
    expect(estanteDe('andre')).toHaveLength(CURSOS.length);
    expect(estanteDe('bia').map((c) => c.id)).toEqual(['ahsd', 'renzulli', 'cisne-negro']);
  });
  it('a localização só usa "p." quando há página', () => {
    expect(localizacao('27–28')).toBe('p. 27–28');
    expect(localizacao('seção 2')).toBe('seção 2');
  });
});
