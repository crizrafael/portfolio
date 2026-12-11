# Portfólio · Cristian Camargo

Site pessoal com crachá 3D interativo (Three.js), animações (GSAP + Lenis) e tema roxo e preto.

## Rodar no computador

```sh
npm install
npm run dev
```

Abre em http://localhost:5173

## Editar o conteúdo

Todo o texto (bio, experiência, projetos, certificações, tecnologias e links) fica em `src/content.ts`.
A foto fica em `public/cristian.png`. Para trocar, substitua o arquivo mantendo o nome.

## Publicar

Conectado à Vercel: cada alteração enviada ao GitHub é publicada sozinha.
Configuração detectada automaticamente (Vite): comando `npm run build`, pasta `dist`.

## Imagem de prévia do LinkedIn

`public/og.png` (1200×630). Para gerar de novo, abra `http://localhost:5173/?og` numa janela de 1200×630 e tire um print.
