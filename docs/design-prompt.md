# Prompt: redesign do blog focado em leitura

## Contexto
Blog pessoal em Astro, na branch `astro` deste repositório. Os textos são em português, sobre web, carreira e JavaScript.
O design atual (e o `mockup.PNG`) deve ser ignorado: nada de degradês, fundo de triângulos, laranja/vermelho ou grade de cards.

## Objetivo
Um design moderno, sóbrio e confortável para leitura longa, inspirado na tipografia e nas cores do Medium,
sem copiar logo, ícones ou fontes proprietárias.

## Tipografia
Fontes servidas pelo próprio site, via Fontsource:
- Corpo dos artigos: Source Serif 4 (`@fontsource-variable/source-serif-4`, com itálico).
- Títulos, navegação e metadados: Inter (já instalada).
- Código: fonte monoespaçada do sistema.

| Elemento | Desktop | Celular | Peso | Altura de linha |
|---|---|---|---|---|
| Título do artigo | 42px | 32px | 700 | 1.24 |
| H2 do artigo | 24px | 22px | 700 | 1.3 |
| Corpo | 20px | 18px | 400 | 1.6 |
| Título na lista | 24px | 20px | 700 | 1.3 |
| Resumo na lista | 16px | 16px | 400 | 1.5 |
| Metadados | 14px | 14px | 400 | 1.45 |
| Código em bloco | 15px | 14px | 400 | 1.6 |

Use `rem`, para respeitar o tamanho de fonte escolhido no navegador. Parágrafos separados por cerca de 1.6em, sem recuo e sem justificar.

## Cores (variáveis CSS)
| Token | Claro | Escuro |
|---|---|---|
| fundo | #FFFFFF | #171717 |
| texto | #242424 | #E5E5E5 |
| texto secundário | #6B6B6B | #B3B3B3 |
| divisor | #F2F2F2 | #2E2E2E |
| fundo de código | #F9F9F9 | #242424 |

O tema segue `prefers-color-scheme`, sem botão e sem JavaScript. Links no texto usam a cor do texto, sublinhados.
Nenhuma cor de destaque além do destaque de sintaxe (Shiki, temas `github-light` e `github-dark`).

## Layout
- Coluna de leitura de no máximo 680px, centralizada, com 24px de margem no celular.
- Cabeçalho fino: nome "Pedro Araujo" à esquerda, "Sobre" à direita, divisor embaixo.
- Home: uma linha de apresentação e a lista de posts em coluna única (data, título, resumo de até 2 linhas, tempo de leitura), separados por divisores. Sem cards e sem imagens.
- Artigo: título, linha com autor, data e tempo de leitura, depois o texto. No fim, link para voltar à lista.
- Citações com barra à esquerda. Blocos de código com rolagem horizontal própria.

## Manter
URLs atuais dos posts, rascunhos fora do build, `/about/`, `/atom.xml`, 404 e o workflow de deploy. Textos do cabeçalho em `src/site.ts`.

## Critérios de aceite
- `npm run build` passa.
- Contraste de pelo menos 4.5:1 em todo texto, nos dois temas, incluindo o código.
- Entre 45 e 75 caracteres por linha no desktop.
- Sem rolagem horizontal da página em 320px de largura.
- Foco visível na navegação por teclado.
- Conferir no navegador a home, um post com código e o "Sobre", em claro e escuro, no desktop e no celular.

Não faça push nem publique. Mostre capturas de tela ao terminar.
