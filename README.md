# pedrotcaraujo.github.io

Blog pessoal feito com [Astro](https://astro.build).

```
npm install
npm run dev
```

## Novo post

Crie `src/content/blog/AAAA-MM-DD-slug.md` com `title` e `description` no front matter. Use `draft: true` para não publicar.

## Publicar

Antes do primeiro deploy, em Settings → Pages do repositório, mude a fonte para **GitHub Actions**. Depois disso, cada push na `master` publica o site.
