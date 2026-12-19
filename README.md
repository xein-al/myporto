# Portfolio xein

Static portfolio yang menampilkan seluruh repo publik GitHub [@xein-al](https://github.com/xein-al). Dibangun dengan Astro, di-deploy ke GitHub Pages via GitHub Actions.

## Jalankan lokal

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

`prebuild` otomatis:
1. `fetch:github` — ambil repo publik via GitHub GraphQL API. Set `GITHUB_TOKEN` untuk data terbaru; tanpa token memakai `src/data/projects.json` yang sudah ada.
2. `tokens:generate` — generate `src/styles/tokens.css` dari `design-tokens.md`.

## Konfigurasi

- `src/data/profile.ts` — bio, skill, timeline, daftar 3 repo yang di-feature, link sosial.
- `astro.config.mjs` — `site` untuk canonical URL.
- `.github/workflows/deploy.yml` — deploy otomatis saat push ke `main` + rebuild harian.

## Catatan

- Tema light mode saja, token warna ada di `design-tokens.md`.
- README proyek belum di-render inline; halaman detail menautkan ke repository GitHub.
