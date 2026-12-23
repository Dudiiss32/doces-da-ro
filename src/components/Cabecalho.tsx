import { useState } from 'react';
import { config } from '../config';
import { linkEncomendar } from '../lib/rotas';

// Leva até uma seção da página inicial, mesmo vindo de outra página.
export function irParaSecao(id: string) {
  const rolar = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  if (window.location.hash.replace(/^#/, '').split('?')[0] && window.location.hash !== '#/') {
    window.location.hash = '#/';
    setTimeout(rolar, 60);
  } else {
    rolar();
  }
}

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);

  const navegar = (id: string) => {
    setMenuAberto(false);
    irParaSecao(id);
  };

  return (
    <header className="cabecalho">
      <div className="container cabecalho-linha">
        <a href="#/" className="logo">{config.nomeLoja}</a>
        <button
          type="button"
          className="botao-menu"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            {menuAberto ? <path d="M6 6l14 14M20 6L6 20" /> : <path d="M4 7h18M4 13h18M4 19h18" />}
          </svg>
        </button>
        <nav id="menu-principal" className={`menu ${menuAberto ? 'aberto' : ''}`} aria-label="Menu principal">
          <button type="button" className="link-menu" onClick={() => navegar('cardapio')}>Cardápio</button>
          <button type="button" className="link-menu" onClick={() => navegar('como-funciona')}>Como funciona</button>
          <button type="button" className="link-menu" onClick={() => navegar('contato')}>Contato</button>
          <a className="botao" href={linkEncomendar()} onClick={() => setMenuAberto(false)}>Fazer encomenda</a>
        </nav>
      </div>
    </header>
  );
}
