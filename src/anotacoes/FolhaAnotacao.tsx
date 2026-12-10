// Botão "Anotar" sempre visível e a folha que se abre por cima da tela para registrar a anotação.
import { useEffect, useRef, useState } from 'react';
import type { Curso } from '../conteudo/tipos';
import type { Anotacao, TipoAnotacao } from '../sessao/progresso';
import { ROTULO_ETAPA, ROTULO_TIPO, useLocal } from './contexto';

const TIPOS: TipoAnotacao[] = ['duvida', 'consideracao', 'ponderacao'];

export function novoId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Folha para criar ou editar uma anotação. Com `existente`, edita; sem, cria ligada ao ponto atual. */
export function FolhaAnotacao({
  curso,
  existente,
  onSalvar,
  onFechar,
}: {
  curso?: Curso;
  existente?: Anotacao;
  onSalvar: (a: Anotacao) => void;
  onFechar: () => void;
}) {
  const local = useLocal();
  const [tipo, setTipo] = useState<TipoAnotacao>(existente?.tipo ?? 'duvida');
  const [texto, setTexto] = useState(existente?.texto ?? '');
  const [ligada, setLigada] = useState(existente ? !!existente.unidadeId : !!local.unidadeId);
  const campo = useRef<HTMLTextAreaElement>(null);
  useEffect(() => campo.current?.focus(), []);

  const unidadeId = existente ? existente.unidadeId : local.unidadeId;
  const etapa = existente ? existente.etapa : local.etapa;
  const unidade = curso?.capitulos.flatMap((c) => c.unidades).find((u) => u.id === unidadeId);

  const salvar = () => {
    const agora = new Date().toISOString();
    const base: Anotacao = existente ?? {
      id: novoId(),
      tipo,
      texto: '',
      etapa,
      unidadeId,
      questaoId: local.questaoId,
      criada: agora,
      editada: agora,
    };
    onSalvar({
      ...base,
      tipo,
      texto: texto.trim(),
      unidadeId: ligada ? unidadeId : undefined,
      etapa: ligada ? base.etapa : 'geral',
      questaoId: ligada ? base.questaoId : undefined,
      editada: agora,
    });
  };

  return (
    <div className="veu" onClick={onFechar}>
      <div className="folha" role="dialog" aria-label="Anotação" onClick={(e) => e.stopPropagation()}>
        <div className="folha-topo">
          <strong>{existente ? 'Editar anotação' : 'Nova anotação'}</strong>
          <button className="discreto" onClick={onFechar}>
            Cancelar
          </button>
        </div>
        <div className="fichas">
          {TIPOS.map((t) => (
            <button key={t} className={`ficha ${tipo === t ? 'escolhida' : ''}`} onClick={() => setTipo(t)}>
              {ROTULO_TIPO[t]}
            </button>
          ))}
        </div>
        <textarea ref={campo} rows={6} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva sua dúvida, consideração ou ponderação…" />
        {unidade ? (
          <label className="ligacao">
            <input type="checkbox" checked={ligada} onChange={(e) => setLigada(e.target.checked)} />
            <span>
              Ligada a <strong>{unidade.titulo}</strong> · {ROTULO_ETAPA[etapa]}
            </span>
          </label>
        ) : (
          <p className="nota">Anotação geral (fora de uma unidade).</p>
        )}
        <button className="primario" disabled={!texto.trim()} onClick={salvar}>
          Guardar anotação
        </button>
      </div>
    </div>
  );
}

export function BotaoAnotar({ onClick }: { onClick: () => void }) {
  return (
    <button className="botao-anotar" onClick={onClick} aria-label="Fazer uma anotação">
      ✎ Anotar
    </button>
  );
}
