# Doces da Rô

Site de uma confeitaria caseira que trabalha por encomenda. Projeto conceito feito para o portfólio da WeberStack.

## O que o site faz

- **Início**: topo animado com os docinhos flutuando, cardápio com filtro por categoria e a seção "Como funciona".
- **Encomenda** (`#/encomendar`): o cliente escolhe o produto, a quantidade e a data num calendário. Só aparecem livres os dias que respeitam a antecedência mínima, que não estão fechados e que não estão lotados. No fim, um botão abre o WhatsApp com a mensagem da encomenda pronta.
- **Painel da loja** (`#/painel`): agenda do mês com as encomendas de cada dia (B = bolo, D = docinhos, P = bolo de pote). Dá pra marcar o sinal como recebido, marcar como entregue, cancelar e bloquear um dia.

## Regras de negócio (em `src/config.ts`)

| Regra | Onde muda |
|---|---|
| Quantas encomendas cabem num dia | `capacidadePorDia` |
| Antecedência mínima | `antecedenciaDias` |
| Dias da semana fechados | `diasFechados` |
| Porcentagem do sinal | `sinalPercentual` |
| WhatsApp, Instagram, horário, bairro | campos com `AJUSTAR` |

Os produtos e preços ficam em `src/data/produtos.ts`. Os preços são exemplos.

## Como rodar

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a pasta dist/ para publicar
```

`npm run build:arquivo-unico` gera `dist-arquivo-unico/index.html`, com o site todo num arquivo só, para mostrar sem servidor.

## Como publicar no Cloudflare Pages

1. Sobe o projeto para um repositório no GitHub.
2. No Cloudflare Pages: Create project → conectar o repositório.
3. Build command: `npm run build` · Output directory: `dist`.

A navegação usa `#` no endereço (ex.: `#/painel`), então não precisa configurar redirecionamento.

## Organização do código

```
src/
  config.ts              regras e dados da loja
  data/produtos.ts       cardápio
  lib/agenda.ts          regras da agenda e onde as encomendas são guardadas
  lib/datas.ts           funções de data (sempre data local, sem fuso)
  lib/rotas.ts           navegação pelo # do endereço
  components/            cabeçalho, rodapé, calendário e ilustrações
  pages/                 Início, Encomendar e Painel
```

## Limitações desta versão (importante)

Esta é uma versão de demonstração:

- **As encomendas ficam no `localStorage` do navegador.** Cada pessoa vê só as próprias, e a Rô não recebe as encomendas feitas em outro celular.
- **O painel não tem login.** Qualquer pessoa que abrir `#/painel` consegue ver e mudar a agenda (de exemplo).

Para virar um site de verdade:

1. Trocar o armazenamento em `src/lib/agenda.ts` por um banco (Supabase, por exemplo). As páginas não precisam mudar, só as funções desse arquivo.
2. Colocar login no painel (Supabase Auth) e regras no banco (Row Level Security): o cliente só pode **criar** encomenda; só a dona pode **ler e alterar**.
3. Conferir a disponibilidade do dia **no servidor** na hora de gravar, porque duas pessoas podem escolher o último horário ao mesmo tempo.
4. Não mostrar dados de clientes (nome, telefone) para quem não está logado.
