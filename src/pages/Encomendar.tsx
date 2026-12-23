import { useMemo, useState, type FormEvent } from 'react';
import { config } from '../config';
import { buscarProduto, formatarPreco, PRODUTOS } from '../data/produtos';
import { criarEncomenda, situacaoDoDia, useAgenda, type Encomenda, type SituacaoDia } from '../lib/agenda';
import { dataPorExtenso, deISO, NOMES_MESES } from '../lib/datas';
import { Calendario } from '../components/Calendario';
import { IconeWhatsApp, Seta } from '../components/Ilustracoes';
import { linkWhatsApp } from '../components/Rodape';

const TEXTO_SITUACAO: Record<SituacaoDia, string> = {
  livre: 'livre',
  lotado: 'lotado',
  bloqueado: 'indisponível',
  fechado: 'fechado',
  'cedo-demais': 'antes do prazo mínimo',
};

interface Erros {
  data?: string;
  nome?: string;
  whatsapp?: string;
  quantidade?: string;
  endereco?: string;
  geral?: string;
}

export function Encomendar({ produtoInicial }: { produtoInicial: string | null }) {
  useAgenda(); // redesenha o calendário se a agenda mudar (por exemplo, no painel em outra aba)

  const [produtoId, setProdutoId] = useState(
    produtoInicial && buscarProduto(produtoInicial) ? produtoInicial : PRODUTOS[0].id,
  );
  const [quantidade, setQuantidade] = useState('1');
  const [data, setData] = useState<string | null>(null);
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [tipoEntrega, setTipoEntrega] = useState<'retirada' | 'entrega'>('retirada');
  const [endereco, setEndereco] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [feita, setFeita] = useState<Encomenda | null>(null);

  // Tira a mensagem de erro de um campo assim que a pessoa mexe nele.
  const limpar = (campo: keyof Erros) => setErros((e) => ({ ...e, [campo]: undefined, geral: undefined }));

  const produto = buscarProduto(produtoId)!;
  const qtd = Number(quantidade);
  const total = useMemo(() => (Number.isFinite(qtd) && qtd > 0 ? qtd * produto.preco : 0), [qtd, produto]);

  function validar(): Erros {
    const e: Erros = {};
    const digitos = whatsapp.replace(/\D/g, '');
    if (!data) e.data = 'Escolha uma data livre no calendário.';
    else if (situacaoDoDia(data) !== 'livre') e.data = 'Essa data não está mais disponível. Escolha outro dia.';
    if (nome.trim().length < 2) e.nome = 'Escreva seu nome.';
    if (digitos.length < 10 || digitos.length > 11) e.whatsapp = 'Escreva o WhatsApp com DDD, por exemplo (54) 99999-9999.';
    if (!Number.isInteger(qtd) || qtd < 1 || qtd > 50) e.quantidade = 'A quantidade precisa ser um número entre 1 e 50.';
    if (tipoEntrega === 'entrega' && endereco.trim().length < 5) e.endereco = 'Escreva o endereço de entrega.';
    return e;
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const encontrados = validar();
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    try {
      const nova = criarEncomenda({
        produtoId,
        quantidade: qtd,
        data: data!,
        nome: nome.trim(),
        whatsapp: whatsapp.replace(/\D/g, ''),
        tipoEntrega,
        endereco: tipoEntrega === 'entrega' ? endereco.trim() : '',
        observacoes: observacoes.trim(),
      });
      setFeita(nova);
      window.scrollTo(0, 0);
    } catch (err) {
      setErros({ geral: err instanceof Error ? err.message : 'Não foi possível registrar a encomenda.' });
    }
  }

  if (feita) return <Confirmacao encomenda={feita} total={total} />;

  return (
    <main className="container pagina-estreita">
      <a href="#/" className="voltar"><Seta direcao="esquerda" /> Voltar ao cardápio</a>
      <h1 className="titulo-manuscrito">Fazer encomenda</h1>

      <form onSubmit={enviar} noValidate className="formulario">
        {erros.geral && <p className="aviso-erro" role="alert">{erros.geral}</p>}

        <fieldset>
          <legend>1. O que você quer?</legend>
          <div className="linha-campos">
            <label className="campo campo-largo">
              Produto
              <select value={produtoId} onChange={(e) => setProdutoId(e.target.value)}>
                {PRODUTOS.map((p) => (
                  <option key={p.id} value={p.id}>{p.nome} ({formatarPreco(p.preco)}/{p.unidade})</option>
                ))}
              </select>
            </label>
            <label className="campo">
              Quantidade ({produto.unidade})
              <input
                type="number" min={1} max={50} inputMode="numeric"
                value={quantidade}
                onChange={(e) => { setQuantidade(e.target.value); limpar('quantidade'); }}
                aria-invalid={!!erros.quantidade}
                aria-describedby={erros.quantidade ? 'erro-quantidade' : undefined}
              />
            </label>
          </div>
          {erros.quantidade && <p id="erro-quantidade" className="erro">{erros.quantidade}</p>}
        </fieldset>

        <fieldset>
          <legend>2. Para qual dia?</legend>
          <Calendario
            rotulo="Escolha a data da encomenda"
            renderDia={(iso) => {
              const situacao = situacaoDoDia(iso);
              const livre = situacao === 'livre';
              const escolhido = iso === data;
              const d = deISO(iso);
              return (
                <button
                  type="button"
                  className={`dia ${livre ? 'dia-livre' : 'dia-ocupado'} ${escolhido ? 'dia-escolhido' : ''}`}
                  disabled={!livre}
                  aria-pressed={escolhido}
                  aria-label={`${d.getDate()} de ${NOMES_MESES[d.getMonth()]}, ${TEXTO_SITUACAO[situacao]}`}
                  onClick={() => { setData(iso); limpar('data'); }}
                >
                  {d.getDate()}
                </button>
              );
            }}
          />
          <div className="legenda">
            <span><i className="quadrado q-livre" /> Livre</span>
            <span><i className="quadrado q-escolhido" /> Escolhido</span>
            <span><i className="quadrado q-ocupado" /> <s>Lotado</s> ou fechado</span>
          </div>
          {erros.data && <p className="erro" role="alert">{erros.data}</p>}
        </fieldset>

        <fieldset>
          <legend>3. Seus dados</legend>
          <label className="campo">
            Seu nome
            <input value={nome} onChange={(e) => { setNome(e.target.value); limpar('nome'); }} autoComplete="name" aria-invalid={!!erros.nome} />
          </label>
          {erros.nome && <p className="erro">{erros.nome}</p>}
          <label className="campo">
            WhatsApp
            <input value={whatsapp} onChange={(e) => { setWhatsapp(e.target.value); limpar('whatsapp'); }} type="tel" inputMode="tel" autoComplete="tel" placeholder="(54) 99999-9999" aria-invalid={!!erros.whatsapp} />
          </label>
          {erros.whatsapp && <p className="erro">{erros.whatsapp}</p>}

          <div className="opcoes" role="radiogroup" aria-label="Retirada ou entrega">
            <label className={`opcao ${tipoEntrega === 'retirada' ? 'ativo' : ''}`}>
              <input type="radio" name="entrega" checked={tipoEntrega === 'retirada'} onChange={() => setTipoEntrega('retirada')} />
              Vou retirar
            </label>
            <label className={`opcao ${tipoEntrega === 'entrega' ? 'ativo' : ''}`}>
              <input type="radio" name="entrega" checked={tipoEntrega === 'entrega'} onChange={() => setTipoEntrega('entrega')} />
              Quero entrega
            </label>
          </div>
          {tipoEntrega === 'entrega' && (
            <>
              <label className="campo">
                Endereço de entrega
                <input value={endereco} onChange={(e) => { setEndereco(e.target.value); limpar('endereco'); }} autoComplete="street-address" aria-invalid={!!erros.endereco} />
              </label>
              {erros.endereco && <p className="erro">{erros.endereco}</p>}
            </>
          )}
          <label className="campo">
            Detalhes (opcional)
            <textarea rows={3} value={observacoes} onChange={(e) => setObservacoes(e.target.value)} placeholder="Sabor, recheio, tema da festa…" maxLength={500} />
          </label>
        </fieldset>

        <div className="resumo">
          <span className="resumo-rotulo">Resumo</span>
          <strong>{qtd > 0 ? `${qtd} ${produto.unidade === 'unidade' ? 'un.' : produto.unidade}` : ''} · {produto.nome}</strong>
          <span>{data ? dataPorExtenso(data) : 'Escolha a data no calendário'}</span>
          <span className="resumo-total">Estimativa: {formatarPreco(total)}</span>
          <small>Sinal de {config.sinalPercentual}% no Pix pra confirmar. O valor final é combinado no WhatsApp.</small>
        </div>

        <button type="submit" className="botao botao-grande botao-cheio">Enviar encomenda</button>
      </form>
    </main>
  );
}

function Confirmacao({ encomenda, total }: { encomenda: Encomenda; total: number }) {
  const produto = buscarProduto(encomenda.produtoId)!;
  const mensagem = [
    `Oi! Fiz uma encomenda pelo site da ${config.nomeLoja}:`,
    `• ${encomenda.quantidade} ${produto.unidade} de ${produto.nome}`,
    `• Data: ${dataPorExtenso(encomenda.data)}`,
    `• ${encomenda.tipoEntrega === 'retirada' ? 'Vou retirar' : `Entrega em: ${encomenda.endereco}`}`,
    encomenda.observacoes ? `• Detalhes: ${encomenda.observacoes}` : '',
    `• Nome: ${encomenda.nome}`,
    `Como faço pra pagar o sinal?`,
  ].filter(Boolean).join('\n');

  return (
    <main className="container pagina-estreita confirmacao">
      <h1 className="titulo-manuscrito">Encomenda enviada!</h1>
      <p>
        Sua data ficou reservada: <strong>{dataPorExtenso(encomenda.data)}</strong>.
        Pra confirmar, manda a mensagem no WhatsApp e paga o sinal de {config.sinalPercentual}% (
        {formatarPreco(total * config.sinalPercentual / 100)}) no Pix.
      </p>
      <a className="botao botao-grande botao-cheio" href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer">
        <IconeWhatsApp /> Enviar no WhatsApp
      </a>
      <a href="#/" className="voltar"><Seta direcao="esquerda" /> Voltar ao início</a>
    </main>
  );
}
