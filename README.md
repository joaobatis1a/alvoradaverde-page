# Realty Showcase

**Site fictício de incorporadora imobiliária** · Next.js · TypeScript · Tailwind CSS · Motion

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-0055FF?style=flat-square&logo=framer&logoColor=white)](https://motion.dev)
[![License: MIT](https://img.shields.io/badge/license-MIT-0E7C72?style=flat-square)](LICENSE)

Redesign de um site de incorporadora, pensado para vender a sensação de morar antes da ficha técnica. A home abre com uma janela em arco que cresce com o scroll, segue para uma vitrine de empreendimentos com palco de fotos, e cada imóvel tem uma página própria com galeria, lazer, planta e contato direto pelo WhatsApp.

🔗 **Demo:** [alvorada-verde.vercel.app](https://alvorada-verde.vercel.app)

![Captura de tela do site Alvorada Verde](docs/img/preview.png)

> Projeto de portfólio. A marca **Alvorada Verde Incorporações**, os empreendimentos, endereços, telefones, e-mails, CNPJ, prêmios, números e textos são **fictícios**. Qualquer semelhança com empresas reais é coincidência. Os créditos das imagens estão mais abaixo.

## Sobre o projeto

O ponto de partida foi a ideia de "mirante": ver o lugar antes de morar nele. Daí vem a identidade, com creme de manhã, verde-mata profundo, verde-folha, teal de água e um âmbar de nascer do sol, a tipografia condensada de letreiro urbano (Big Shoulders) e o arco como forma recorrente.

O objetivo foi fugir do catálogo de imóveis em grade: cada seção tem um gesto próprio, com movimento que conta algo e não só decora. O mobile foi desenhado à parte para passar a mesma sensação do desktop com gestos de toque.

## Funcionalidades

- **Janela em arco**: o hero abre com o scroll até virar a tela inteira
- **Vitrine**: lista de empreendimentos ao lado de um palco que avança sozinho, com filtro por fase (lançamento, em obra, pronto); no celular, cada nome se abre no próprio palco
- **Lazer**: foto fixa que troca conforme os nomes passam pelo meio da tela, no desktop e no mobile
- Empreendimentos entregues em duas esteiras contínuas, prêmios e certificações, números que contam ao entrar na tela e blog
- **Página de cada imóvel**: hero com reel dos renders, ficha técnica, lazer, galeria em esteiras com ampliação (com swipe no celular), planta e outros empreendimentos da mesma fase
- **Listagem** por fase em rotas próprias, com filtros de cidade, quartos e busca por nome sincronizados com a URL
- Barra de contato fixa nas páginas de imóvel; no celular ela assume o lugar do dock de navegação
- **Mobile**: navegação num dock inferior ao alcance do polegar, no lugar do menu em tela cheia
- Formulário de contato que monta a mensagem e abre direto no WhatsApp
- Páginas institucionais: empresa, premiações, certificações, trabalhe conosco, assistência técnica, ouvidoria, portal do cliente e políticas
- Acessibilidade: link para pular ao conteúdo, foco visível, `aria` nos controles e respeito a `prefers-reduced-motion` (sem scroll suave nem animações)

## Stack

- **[Next.js 16](https://nextjs.org)** (App Router, Cache Components, rotas pré-renderizadas) + **React 19** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com)**, tokens da marca em `src/app/globals.css`
- **[Motion](https://motion.dev)**, animações, scroll e gestos
- **[Lenis](https://lenis.darkroom.engineering/)**, scroll suave
- **YouTube IFrame API**, filme de fundo e player de vídeos (inativo neste projeto, que não cadastra vídeos)
- **[Vercel](https://vercel.com)**, deploy

Projeto **frontend-only**: não há backend nem banco de dados. Todo o conteúdo editável fica em três arquivos:

- `src/config/site.ts`: nome, contatos, endereço e menu (troque aqui para mudar a marca do site inteiro)
- `src/data/properties.ts`: empreendimentos, fases, fichas técnicas e galerias
- `src/data/content.ts`: blog, prêmios, números, linha do tempo e certificações

## Como rodar localmente

```bash
git clone https://github.com/joaobatis1a/alvorada-verde.git
cd alvorada-verde
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Não é preciso configurar variáveis de ambiente.

## Créditos das imagens

As fotos de fachadas, áreas de lazer, interiores e prédios vêm do [Unsplash](https://unsplash.com), sob a licença do Unsplash (uso livre). Identificadores usados: `be6161a56a0c`, `1564013799919-ab600027ffc6`, `1600596542815-ffad4c1539a9`, `1600607687939-ce8a6c25118c`, `1613977257363-707ba9348227`, `1600210492486-724fe5c67fb0`, `1502005229762-cf1b2da7c5d6`, `1484154218962-a197022b5858`, `1545324418-cc1a3fa10c00`, `1460317442991-0ec209397118`, `1480074568708-e7b720bb3f09`, `1486406146926-c627a92ad1ab`, `1518780664697-55e3ad937233`, `1494526585095-c41746248156`, `1600566753190-17f0baa2a6c3` e `1613490493576-7fde63acd811`.

As plantas baixas, a logo, os selos e os ícones foram desenhados para este projeto.

## Autor

**João Batista Neto**

- GitHub: [@joaobatis1a](https://github.com/joaobatis1a)
- LinkedIn: [joao-batista-silva-neto](https://linkedin.com/in/joao-batista-silva-neto)
- E-mail: [profissionalba1is1a@gmail.com](mailto:profissionalba1is1a@gmail.com)

## Licença

O código é distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para mais detalhes. A marca, os textos e os dados fictícios não fazem parte da licença, e as imagens seguem as licenças indicadas acima.
