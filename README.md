# naishabbas.com

The source of my portfolio site: case studies, notes, a Now page and a plain-text fact sheet for AI assistants ([/llms.txt](https://naishabbas.com/llms.txt)).

Built with [Astro](https://astro.build) as a static site, with plain CSS and self-hosted variable fonts (Archivo, Hanken Grotesk and Geist Mono). Hosted on Vercel.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

- `src/content/work/`: the case studies (MDX)
- `src/content/notes/`: the notes (MDX)
- `src/data/`: site facts, the timeline, the archive of smaller work, and the llms.txt builder
- `src/components/`, `src/layouts/`, `src/styles/global.css`: the "spec sheet" design

Every number on the site comes from a source I keep in a private claims ledger. Screens of my own apps use made-up sample data.

The hero loop and trailer were made in code with HyperFrames and GSAP. Trailer music: "Chasing Daylight" by Scott Buckley ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

© 2026 Naish Abbas. The code is free to read and learn from; please don't reuse the written content or images as your own.
