# Paralelo Dois

Expedições por coordenada nos Lençóis Maranhenses — conceito fictício de site de passeios, saindo de Barreirinhas/MA.

O site é uma carta de navegação: em vez de hero com foto e seções empilhadas, a navegação principal é um mapa plotado em tela cheia. O visitante toca num ponto (P-01 a P-04) e o painel de leitura ao lado mostra a rota, os dados e a reserva pelo WhatsApp.

## Stack

Vite + React, imagens WebP, sem dependências além do React.

```bash
npm install
npm run dev
npm run build
```

## Estrutura

- `src/App.jsx` — console/carta, ficha do ponto, diário de bordo, perguntas e reserva
- `src/data/rotas.js` — pontos plotados, coordenadas e perguntas
- `src/styles/app.css` — grade de instrumento, mira dos pontos, responsivo
- `public/images/` — registros de campo em WebP
