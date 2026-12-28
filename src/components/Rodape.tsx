import { config } from '../config';
import { BotaoWhatsApp } from './BotaoWhatsApp';

export function Rodape() {
  return (
    <>
      <section id="contato" className="container">
        <div className="faixa-contato">
          <div>
            <h2 className="titulo-manuscrito">Ficou com alguma dúvida?</h2>
            <p>Me chama no WhatsApp que eu te respondo assim que sair do forno.</p>
          </div>
          <BotaoWhatsApp
            className="botao botao-claro"
            texto="Chamar no WhatsApp"
            mensagem={`Oi! Vim pelo site da ${config.nomeLoja} e queria tirar uma dúvida.`}
          />
        </div>
      </section>
      <footer className="rodape">
        <div className="container rodape-linha">
          <div>
            <span className="logo">{config.nomeLoja}</span>
            <p>
              {config.cidade}
              <br />
              Instagram:{' '}
              {/* Mesmo motivo do WhatsApp: `instagram` é um valor de exemplo, então no modo
                  demonstração o perfil aparece como texto, sem levar a lugar nenhum. */}
              {config.modoDemonstracao ? (
                <span>@{config.instagram}</span>
              ) : (
                <a href={`https://instagram.com/${config.instagram}`} target="_blank" rel="noopener noreferrer">
                  @{config.instagram}
                </a>
              )}
              <br />
              Atendimento: {config.horario}
            </p>
          </div>
          <p className="rodape-credito">
            Projeto conceito · <a href="#/painel">Painel da loja</a> · site por WeberStack
          </p>
        </div>
      </footer>
    </>
  );
}
