import { useState } from 'react';
import { config } from '../config';
import { CATEGORIAS, formatarPreco, PRODUTOS, type Categoria } from '../data/produtos';
import { linkEncomendar } from '../lib/rotas';
import { BoloFatia, Cupcake, IlustracaoProduto, Onda } from '../components/Ilustracoes';

const PASSOS = [
  { titulo: 'Escolha o doce', texto: 'Veja o cardápio e toque em Encomendar.' },
  { titulo: 'Escolha a data', texto: `As datas lotadas já aparecem bloqueadas. Encomendas com ${config.antecedenciaDias} dias de antecedência.` },
  { titulo: 'Confirme com o sinal', texto: `Você paga ${config.sinalPercentual}% de sinal no Pix e recebe a confirmação no WhatsApp.` },
  { titulo: 'Retire ou receba', texto: `Retirada no bairro ${config.bairroRetirada} ou entrega combinada pelo WhatsApp.` },
];

export function Inicio() {
  const [categoria, setCategoria] = useState<Categoria | 'todos'>('todos');
  const produtos = PRODUTOS.filter((p) => categoria === 'todos' || p.categoria === categoria);

  return (
    <main>
      <section className="hero">
        <div className="hero-doces" aria-hidden="true">
          <Cupcake className="flutua d0 pos-1" tamanho={90} />
          <BoloFatia className="flutua d1 pos-2" tamanho={150} />
          <Cupcake className="flutua d2 pos-3 some-no-celular" tamanho={54} cobertura="#FFF0E0" />
          <Cupcake className="flutua d3 pos-4" tamanho={80} cobertura="#F6D6C2" />
          <BoloFatia className="flutua d2 pos-5" tamanho={130} />
          <Cupcake className="flutua d1 pos-6 some-no-celular" tamanho={56} />
          <svg className="brilhos" viewBox="0 0 1280 560" preserveAspectRatio="none">
            <path d="M240 60l8 10M1000 40l-6 11M120 260l14 3M1150 250l-13 5M380 470l9-7M900 480l-8-8M520 70l6 9M760 60l-5 10" stroke="#C46A72" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="hero-texto">
          <p className="hero-doces-da entra">Doces da</p>
          <h1 className="hero-ro entra atraso-1">Rô</h1>
          <p className="hero-frase entra atraso-2">Bolos e doces feitos em casa, por encomenda, em Bento Gonçalves</p>
          <a className="botao botao-grande entra atraso-2" href={linkEncomendar()}>Fazer encomenda</a>
        </div>
      </section>

      <Onda />

      <section id="cardapio" className="container secao">
        <h2 className="titulo-manuscrito">Cardápio</h2>
        <div className="filtros" role="group" aria-label="Filtrar por categoria">
          {CATEGORIAS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filtro ${categoria === c.id ? 'ativo' : ''}`}
              aria-pressed={categoria === c.id}
              onClick={() => setCategoria(c.id)}
            >
              {c.nome}
            </button>
          ))}
        </div>
        <div className="produtos">
          {produtos.map((p) => (
            <article key={p.id} className="produto">
              <div className="produto-arte">
                <IlustracaoProduto arte={p.arte} grande />
              </div>
              <div className="produto-info">
                <h3>{p.nome}</h3>
                <p>{p.descricao}</p>
                <div className="produto-rodape">
                  <span className="preco">
                    {formatarPreco(p.preco)} <small>/{p.unidade}</small>
                  </span>
                  <a className="botao" href={linkEncomendar(p.id)} aria-label={`Encomendar ${p.nome}`}>Encomendar</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="como-funciona" className="container secao">
        <h2 className="titulo-manuscrito">Como funciona</h2>
        <ol className="passos">
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo} className="passo">
              <span className="passo-numero" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
