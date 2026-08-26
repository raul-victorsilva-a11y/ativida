# Byte & Bun Lanchonete

Sistema de pedidos da Byte & Bun — projeto integrado desenvolvido durante
o curso Técnico em Desenvolvimento de Sistemas (SESI SENAI Palhoça).

## O que é

Uma calculadora de pedidos com frontend em HTML/CSS/JavaScript puro e
backend em Node.js (Express). O cardápio e o cálculo do total vivem no
servidor; o frontend busca tudo dinamicamente via fetch — nenhum preço
fica fixo no código da tela.

## Como rodar

É preciso rodar o backend e o frontend ao mesmo tempo, em dois terminais.

**Terminal 1 — backend:**
```
cd backend
npm install
node server.js
```
O servidor sobe em `http://localhost:3000`.

**Terminal 2 — frontend:**
Abra a pasta `frontend/` no VS Code e use a extensão Live Server para
abrir `index.html` (ou apenas dê duplo clique no arquivo).

## Estrutura do projeto

```
byte-e-bun-lanchonete/
├── backend/
│   ├── server.js       # API Express: cardapio, pedido, CORS
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js       # fetch do cardapio + envio do pedido
└── README.md
```

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/cardapio` | Lista completa do cardápio, em JSON |
| GET | `/cardapio/:categoria` | Filtra por `pao`, `recheio` ou `molho` |
| POST | `/pedido` | Recebe `{ pao, recheio, molho }` e devolve o total calculado |

## Tecnologias

- Node.js + Express
- JavaScript (fetch, async/await)
- HTML/CSS

---
Projeto desenvolvido nas Aulas 01 a 04 da disciplina de Lógica de Programação.
