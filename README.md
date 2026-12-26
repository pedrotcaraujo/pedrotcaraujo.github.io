# pedrotcaraujo.github.io

Blog pessoal feito com [Astro](https://astro.build).

```
npm install
npm run dev
```

## Novo post

Crie `src/content/blog/AAAA-MM-DD-slug.md` com `title` e `description` no front matter. Use `draft: true` para não publicar.

## Publicar

Cada push na `master` publica o site pelo GitHub Actions. Em Settings → Pages, a fonte precisa estar em **GitHub Actions**.

Convenções de código, design e conteúdo estão em [AGENTS.md](AGENTS.md).
