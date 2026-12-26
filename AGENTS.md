# AGENTS.md

Blog pessoal do Pedro Araujo, em português, sobre web, carreira e JavaScript. Site estático em Astro, publicado no GitHub Pages.

## Comandos

- `npm install`: instala as dependências (Node >= 22.23.4, exigido pelo Astro).
- `npm run dev`: servidor local em http://localhost:4321.
- `npm run build`: gera `dist/`. É a verificação obrigatória; não há testes nem lint.
- `npm run preview`: serve o `dist/` gerado.

Depois de mudar `astro.config.mjs`, reinicie o servidor local.

## Estrutura

- `src/content/blog/`: posts em Markdown, `AAAA-MM-DD-slug.md`.
- `src/content.config.ts`: schema do front matter (`title`, `description`, `draft`).
- `src/posts.ts`: lista de posts, URLs, datas e tempo de leitura.
- `src/site.ts`: nome e frase de apresentação.
- `src/layouts/Base.astro`: cabeçalho, rodapé e metadados.
- `src/pages/`: home, post (`[...path].astro`), sobre, 404 e feed (`atom.xml.ts`).
- `src/styles/global.css`: todo o estilo.
- `.github/workflows/deploy.yml`: build e deploy a cada push na `master`.

## Regras

- **URLs não mudam.** O nome do arquivo define `/AAAA/MM/DD/slug/`, com maiúsculas preservadas.
- **Rascunhos:** `draft: true` tira o post do site, mas o arquivo continua visível no repositório, que é público.
- **Sem JavaScript no cliente.** Tema e animações são só CSS.
- **Dependências:** não adicione sem necessidade. Fontes são servidas pelo próprio site (Fontsource).
- **Publicação:** um push na `master` publica o site. Só faça push quando pedirem.

## Design

Foco em leitura longa, sóbrio e discreto, inspirado no Medium, sem copiar marca ou fontes proprietárias.

- Source Serif 4 no corpo dos artigos; Inter em títulos, navegação e metadados.
- Coluna única de até 680px. Home em lista, sem cards nem imagens. A única imagem fixa é a foto pequena no cabeçalho.
- Só cores neutras (variáveis em `global.css`), sem degradês. Cor apenas no destaque de código.
- Claro e escuro seguem `prefers-color-scheme`.
- Animações suaves, quase imperceptíveis, sempre dentro de `prefers-reduced-motion: no-preference`.
- Contraste mínimo de 4.5:1, foco visível por teclado e nenhuma rolagem horizontal em 320px.

## Conteúdo

- Os textos são do autor: preserve a voz e não reescreva sem pedido.
- Não invente fatos, experiências ou dados sobre o autor.
- Não publique material interno de empregadores (código, imagens, links).
