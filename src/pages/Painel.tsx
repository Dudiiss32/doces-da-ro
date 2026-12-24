import { useState } from 'react';
import { config } from '../config';
import { buscarProduto, letraDaCategoria } from '../data/produtos';
import {
  alternarBloqueio, encomendasDoDia, mudarStatus, NOMES_STATUS, restaurarExemplo,
  situacaoDoDia, useAgenda, type Status,
} from '../lib/agenda';
import { dataPorExtenso, deISO, hojeISO, NOMES_MESES } from '../lib/datas';
import { Calendario } from '../components/Calendario';

const PROXIMO_STATUS: Partial<Record<Status, { status: Status; texto: string }>> = {
  aguardando_sinal: { status: 'confirmada', texto: 'Sinal recebido' },
  confirmada: { status: 'entregue', texto: 'Marcar como entregue' },
};

export function Painel() {
  const { encomendas, diasBloqueados } = useAgenda();
  const proxima = encomendas
    .filter((e) => e.status !== 'cancelada' && e.data >= hojeISO())
    .sort((a, b) => a.data.localeCompare(b.data))[0];
  const [dia, setDia] = useState<string>(proxima?.data ?? hojeISO());
  const [confirmando, setConfirmando] = useState<string | null>(null);

  const doDia = encomendasDoDia(dia);
  const situacao = situacaoDoDia(dia);
  const bloqueado = diasBloqueados.includes(dia);
  const aguardando = encomendas.filter((e) => e.status === 'aguardando_sinal').length;

  return (
    <main className="container painel">
      <p className="aviso-demo">
        Versão de demonstração: os dados ficam só neste navegador. No site real, o painel fica protegido por login.
      </p>
      <h1 className="titulo-manuscrito">Minha agenda</h1>
      <p className="painel-resumo">
        {aguardando === 0 ? 'Nenhuma encomenda esperando sinal.' : `${aguardando} encomenda${aguardando > 1 ? 's' : ''} esperando o sinal.`}
      </p>

      <div className="painel-colunas">
        <div>
          <Calendario
            rotulo="Agenda de encomendas"
            mesInicial={dia}
            renderDia={(iso) => {
              const lista = encomendasDoDia(iso);
              const cheio = lista.length >= config.capacidadePorDia || diasBloqueados.includes(iso);
              const d = deISO(iso);
              return (
                <button
                  type="button"
                  className={`dia-painel ${iso === dia ? 'dia-escolhido-painel' : ''} ${cheio ? 'dia-cheio' : ''}`}
                  aria-pressed={iso === dia}
                  aria-label={`${d.getDate()} de ${NOMES_MESES[d.getMonth()]}, ${lista.length} encomenda${lista.length === 1 ? '' : 's'}${cheio ? ', lotado' : ''}`}
                  onClick={() => setDia(iso)}
                >
                  <span className="dia-numero">{d.getDate()}</span>
                  <span className="selos">
                    {lista.slice(0, 2).map((e) => {
                      const p = buscarProduto(e.produtoId);
                      const letra = p ? letraDaCategoria(p.categoria) : '?';
                      return <span key={e.id} className={`selo selo-${letra}`}>{letra}</span>;
                    })}
                  </span>
                </button>
              );
            }}
          />
          <div className="legenda legenda-painel">
            <span><i className="selo selo-B">B</i> Bolo</span>
            <span><i className="selo selo-D">D</i> Docinhos</span>
            <span><i className="selo selo-P">P</i> Bolo de pote</span>
            <span><i className="quadrado q-cheio" /> Dia lotado</span>
          </div>
        </div>

        <section className="detalhe-dia" aria-live="polite">
          <h2>{dataPorExtenso(dia)}</h2>
          <p className="detalhe-situacao">
            {doDia.length} de {config.capacidadePorDia} encomendas ·{' '}
            {situacao === 'livre' ? 'aparece livre pros clientes' : 'não aparece pros clientes'}
          </p>

          {doDia.length === 0 && <p>Nenhuma encomenda nesse dia.</p>}
          {doDia.map((e) => {
            const p = buscarProduto(e.produtoId);
            const letra = p ? letraDaCategoria(p.categoria) : '?';
            const proximo = PROXIMO_STATUS[e.status];
            return (
              <article key={e.id} className="pedido">
                <span className={`selo selo-grande selo-${letra}`} aria-hidden="true">{letra}</span>
                <div className="pedido-info">
                  <strong>{p?.nome ?? 'Produto removido'}</strong>
                  <span>{e.quantidade} {p?.unidade} {e.observacoes && `· ${e.observacoes}`}</span>
                  <span>{e.nome} · {e.tipoEntrega === 'retirada' ? 'retirada' : `entrega: ${e.endereco}`}</span>
                  <span className={`status status-${e.status}`}>{NOMES_STATUS[e.status]}</span>
                  <div className="pedido-acoes">
                    {proximo && (
                      <button type="button" className="botao botao-pequeno" onClick={() => mudarStatus(e.id, proximo.status)}>
                        {proximo.texto}
                      </button>
                    )}
                    {!config.modoDemonstracao && (
                      <a className="botao botao-pequeno botao-contorno" href={`https://wa.me/55${e.whatsapp}`} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                    )}
                    {e.status !== 'entregue' && confirmando !== e.id && (
                      <button type="button" className="botao botao-pequeno botao-texto" onClick={() => setConfirmando(e.id)}>
                        Cancelar
                      </button>
                    )}
                    {confirmando === e.id && (
                      <span className="confirmar" role="group" aria-label="Confirmar cancelamento">
                        Cancelar mesmo? O dia volta a ficar livre.
                        <button type="button" className="botao botao-pequeno" onClick={() => { mudarStatus(e.id, 'cancelada'); setConfirmando(null); }}>Sim, cancelar</button>
                        <button type="button" className="botao botao-pequeno botao-texto" onClick={() => setConfirmando(null)}>Não</button>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {(situacao !== 'fechado' && situacao !== 'cedo-demais') || bloqueado ? (
            <button type="button" className="botao botao-contorno botao-largo" onClick={() => alternarBloqueio(dia)}>
              {bloqueado ? 'Liberar este dia' : 'Bloquear este dia'}
            </button>
          ) : null}
        </section>
      </div>

      <button type="button" className="botao-texto restaurar" onClick={restaurarExemplo}>
        Voltar aos dados de exemplo
      </button>
    </main>
  );
}
