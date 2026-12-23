import { useRota } from './lib/rotas';
import { Cabecalho } from './components/Cabecalho';
import { Rodape } from './components/Rodape';
import { Inicio } from './pages/Inicio';
import { Encomendar } from './pages/Encomendar';
import { Painel } from './pages/Painel';

export function App() {
  const rota = useRota();
  return (
    <>
      <Cabecalho />
      {rota.pagina === 'inicio' && <Inicio />}
      {/* key: reinicia o formulário quando o cliente vem de outro produto */}
      {rota.pagina === 'encomendar' && <Encomendar key={rota.params.get('produto') ?? ''} produtoInicial={rota.params.get('produto')} />}
      {rota.pagina === 'painel' && <Painel />}
      <Rodape />
    </>
  );
}
