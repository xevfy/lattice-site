# lattice-site

Сайт хаба Lattice на [lattice.xevfy.xyz](https://lattice.xevfy.xyz): лендинг, живой каталог
и раздача файлов реестра (`/registry/index.json` и далее).

АстроСтатика на [Astro](https://astro.build), деплой на GitHub Pages. Реестр дублируется
автоматически: workflow берёт файлы из `xevfy/lattice-registry` на этапе сборки.

## Локально

```bash
npm ci
npm run registry:sync   # скопировать ../lattice-registry в public/registry (или скачать)
npm run dev             # http://localhost:4321
npm run build           # dist/
```

`registry:sync` берёт файлы из соседнего клона `../lattice-registry`, а если его нет —
скачивает с `xevfy.github.io/lattice-registry`. Каталог `public/registry` в git не попадает.

## Структура

```
src/pages/
├── index.astro        # лендинг + мини-статус реестра
├── catalog.astro      # каталог: index.json на клиенте, автодетект ОС
├── docs/
│   ├── index.astro    # обзор, пути на диске
│   ├── install.astro  # релизы, сборка и подключение реестра
│   └── registry.astro # формат реестра и подпись
└── 404.astro
scripts/sync-registry.mjs
```

## Домен

`public/CNAME` содержит `lattice.xevfy.xyz`. В DNS нужна запись
`CNAME lattice.xevfy.xyz → xevfy.github.io`, затем в Settings → Pages репозитория указать
домен и включить Enforce HTTPS.
