// Navegação simples pelo "#" do endereço (ex.: #/encomendar?produto=brigadeiro).
// Funciona em qualquer hospedagem estática, sem configurar redirecionamento no servidor.

import { useEffect, useState } from 'react';

export interface Rota {
  pagina: 'inicio' | 'encomendar' | 'painel';
  params: URLSearchParams;
}

function lerRota(): Rota {
  const [caminho, busca = ''] = window.location.hash.replace(/^#/, '').split('?');
  const params = new URLSearchParams(busca);
  if (caminho === '/encomendar') return { pagina: 'encomendar', params };
  if (caminho === '/painel') return { pagina: 'painel', params };
  return { pagina: 'inicio', params };
}

export function useRota(): Rota {
  const [rota, setRota] = useState(lerRota);
  useEffect(() => {
    const mudou = () => {
      setRota(lerRota());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', mudou);
    return () => window.removeEventListener('hashchange', mudou);
  }, []);
  return rota;
}

export function linkEncomendar(produtoId?: string): string {
  return produtoId ? `#/encomendar?produto=${encodeURIComponent(produtoId)}` : '#/encomendar';
}
