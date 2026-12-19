# PRD: Portfolio Website xein

## 1. Ringkasan Eksekutif
- **Masalah**: Perlu satu tempat terpusat yang menampilkan semua proyek publik GitHub user `xein` dengan rapi, searchable, dan profesional untuk kebutuhan personal branding, job hunting, atau showcase ke klien.
- **Solusi**: Static site portfolio (Astro) yang fetch data repo publik dari GitHub API secara otomatis saat build, dengan halaman daftar proyek (filter by bahasa/topik), halaman detail proyek, halaman About/Profile, dan halaman Kontak. Deploy gratis ke GitHub Pages.
- **Metrik Sukses**:
  - Build & deploy otomatis via GitHub Actions < 3 menit
  - Load time < 2 detik (Lighthouse Performance ≥ 90)
  - Semua 15+ repo publik tertampil dengan benar (deskripsi, topics, bahasa, link demo/code)
  - Mobile-first responsive, WCAG AA

---

## 2. User & Konteks
- **Persona Utama**: `xein` — Developer fullstack/backend yang mau showcase portofolio ke recruiter, klien freelance, dan komunitas.
- **Pain Point**: Repo GitHub tersebar, tidak ada halaman tunggal yang rapi, README tidak konsisten, sulit difilter.
- **User Journey Singkat**:
  1. Pengunjung buka `xein.github.io` → lihat hero + ringkasan skill
  2. Klik "Projects" → filter by "TypeScript" → lihat 3 repo relevan
  3. Klik repo → baca deskripsi, tech stack, buka demo/code
  4. Klik "About" → baca bio, skill, link LinkedIn/GitHub/Email
  5. Klik "Contact" → kirim email via mailto: atau form Netlify Forms

---

## 3. Scope
### In Scope (MVP)
- [ ] **Data Layer**: Fetch semua repo publik dari `github.com/xein` via GitHub GraphQL API (build-time)
- [ ] **Halaman Projects**: Grid/list responsive, filter by bahasa (top 5), topik, search by nama/deskripsi
- [ ] **Halaman Detail Proyek**: README (rendered markdown), metadata (stars, forks, updated, license, topics), link demo & source
- [ ] **Halaman About**: Foto, bio, tech stack badges, timeline pengalaman/pendidikan, link sosial
- [ ] **Halaman Contact**: Email (mailto), link LinkedIn/GitHub/Twitter, optional Netlify Forms
- [ ] **SEO & Meta**: Open Graph, Twitter Card, JSON-LD Person/Project, sitemap.xml, robots.txt
- [ ] **Deploy**: GitHub Actions → GitHub Pages (custom domain ready)
- [ ] **Theming**: Light mode only (color-scheme: light), design tokens di `design-tokens.md`

### Out of Scope (Fase Berikutnya)
- Dark mode toggle
- Blog/artikel terintegrasi
- Analytics (Plausible/Umami) — nanti kalau butuh
- CMS untuk konten About (sekarang hardcode di file `.astro`/`.md`)
- Private repo showcase (butuh PAT + backend)
- i18n (multi-bahasa)

---

## 4. Kebutuhan Fungsional
| ID | User Story | Kriteria Penerimaan | Prioritas |
|----|------------|---------------------|-----------|
| FR-01 | Sebagai pengunjung, saya mau lihat daftar semua repo publik `xein` supaya tahu proyek apa saja yang pernah dikerjakan | - Semua repo publik (non-fork, non-archived) tampil<br>- Minimal: nama, deskripsi singkat, bahasa utama, topics, updated_at, link repo | P0 |
| FR-02 | Sebagai pengunjung, saya mau filter proyek by bahasa pemrograman supaya cari proyek relevan cepat | - Dropdown/checkbox filter bahasa (top 5 bahasa paling banyak dipakai)<br>- Filter kombinasi (bahasa + topik + search)<br>- URL sync (shareable link dengan query params) | P0 |
| FR-03 | Sebagai pengunjung, saya mau buka detail proyek supaya baca README lengkap & metadata | - README di-render sebagai HTML (markdown-it + shiki highlighting)<br>- Metadata: stars, forks, watchers, license, topics, bahasa %, link demo (homepage), link source<br>- Tombol "View on GitHub" & "Live Demo" (kalau ada) | P0 |
| FR-04 | Sebagai pengunjung, saya mau baca profil `xein` supaya kenal background & skill | - Foto, nama, headline, bio markdown<br>- Skill badges (kategorisasi: Language, Framework, Tool, Database, dll)<br>- Timeline: pekerjaan, pendidikan, sertifikasi<br>- Link sosial: GitHub, LinkedIn, Twitter/X, Email | P0 |
| FR-05 | Sebagai pengunjung, saya mau hubungi `xein` supaya bisa kolaborasi/hiring | - Tombol "Email Me" → mailto: dengan subject prefill<br>- Link LinkedIn/GitHub/Twitter target=_blank<br>- Optional: Netlify Forms contact form | P1 |
| FR-06 | Sebagai `xein`, saya mau update portfolio otomatis saat push ke GitHub supaya gak perlu manual rebuild | - GitHub Actions workflow: trigger on push to main + schedule daily<br>- Build Astro → deploy ke gh-pages branch<br>- Cache GitHub API response (rate limit) | P0 |
| FR-07 | Sebagai pengunjung mobile, saya mau pengalaman responsif & cepat supaya nyaman browsing di HP | - Mobile-first CSS (breakpoint: 640, 768, 1024, 1280)<br>- Touch target ≥ 44px<br>- Lighthouse Performance ≥ 90, Accessibility ≥ 95 | P0 |

---

## 5. Kebutuhan Non-Fungsional
- **Performa**:
  - Build time < 3 menit (GitHub Actions free tier)
  - FCP < 1.5s, LCP < 2.5s, CLS < 0.1 (Lighthouse)
  - Static HTML + minimal JS (Astro island hydration hanya untuk filter/search)
  - Image optimization: Astro Image + WebP/AVIF, lazy load
- **Keamanan**:
  - GitHub Token (PAT) hanya di GitHub Actions secrets, tidak di client
  - CSP header via GitHub Pages `_headers` file
  - Sanitize markdown rendering (DOMPurify atau remark-rehype safe)
- **Aksesibilitas**: WCAG 2.1 AA — semantic HTML, focus visible, color contrast ≥ 4.5:1, alt text gambar, ARIA label filter
- **Skalabilitas**: Hanya static files, handle 100+ repo tanpa masalah. Rate limit GitHub API: 5000 req/hr (authenticated), cukup untuk daily build.

---

## 6. Desain & UX (High-Level)
- **Flow Utama**:
  ```
  Home (Hero + Stats + Featured 3 Projects)
    ├─ Projects (Grid + Sidebar Filter) → Project Detail
    ├─ About (Bio + Skills + Timeline + Social)
    └─ Contact (Email + Social Links)
  ```
- **Layar Kunci**:
  1. `index.astro` — Hero, stats cards (total repo, stars, bahasa), 3 featured projects
  2. `projects/index.astro` — Grid + filter sidebar (bahasa, topik, search), pagination/infinite scroll
  3. `projects/[slug].astro` — Detail: README, metadata, actions
  4. `about.astro` — Profile, skills grouped, timeline, social
  5. `contact.astro` — Email button, social links, optional form
- **Design Tokens**: Akan dibuat di `design-tokens.md` (referensi: Emerald theme dari CoWork Space project — primary #007838, bg #f9fafc, surface #fff, border #e2e4e4, teks #0b0b0f, muted #64646a)
- **Edge Case UX**:
  - Empty state filter: "Tidak ada proyek yang cocok. Coba hapus filter."
  - Loading skeleton untuk grid (build-time static, jadi minimal)
  - Error boundary: "Gagal memuat data. Coba refresh."
  - Repo tanpa README: tampilkan "Belum ada deskripsi" + link ke repo
  - Repo private/archived/fork: disembunyikan by default

---

## 7. Arsitektur Teknis (Ringkas)
- **Stack**:
  - **Framework**: Astro v5 (Static Site Generation, Island Hydration)
  - **Styling**: Vanilla CSS + CSS Custom Properties (design tokens), no framework
  - **Markdown**: `@astrojs/mdx` + `remark-gfm` + `rehype-shiki` (syntax highlight)
  - **Data Fetch**: GitHub GraphQL API (build-time script di `scripts/fetch-github.ts`)
  - **Deploy**: GitHub Actions → `gh-pages` branch → GitHub Pages
  - **Domain**: Custom domain ready (`xein.dev` atau subdomain)
- **Struktur Proyek**:
  ```
  myporto/
  ├── src/
  │   ├── components/      # Astro components (ProjectCard, FilterSidebar, SkillBadge, dll)
  │   ├── layouts/         # BaseLayout, ProjectLayout
  │   ├── pages/           # index, projects/, about, contact
  │   ├── styles/          # global.css, tokens.css (generated from design-tokens.md)
  │   ├── data/            # projects.json (generated), profile.json (manual)
  │   └── scripts/         # fetch-github.ts (build-time)
  ├── public/              # favicon, og-image, fonts
  ├── design-tokens.md     # Design tokens (colors, spacing, typography, radius, shadow)
  ├── astro.config.mjs
  ├── package.json
  └── .github/workflows/deploy.yml
  ```
- **Data Flow**:
  ```
  GitHub GraphQL API
       │
       ▼
  scripts/fetch-github.ts (Node.js, run at build)
       │
       ▼
  src/data/projects.json (typed via zod/TypeScript interface)
       │
       ▼
  Astro build → static HTML/CSS/JS
       │
       ▼
  GitHub Pages
  ```
- **Integrasi Eksternal**:
  - GitHub API (GraphQL) — PAT di GitHub Secrets
  - Netlify Forms (optional) — contact form endpoint
  - Fonts: Google Fonts (self-hosted via `@fontsource` atau local `.woff2`)
- **Migrasi Data**: Tidak ada (greenfield)

---

## 8. Rencana Rilis
| Sprint | Fokus | Deliverable | Definition of Done |
|--------|-------|-------------|---------------------|
| 1 | Fondasi & Data | `fetch-github.ts` → `projects.json`, TypeScript types, Astro config, design-tokens.md | Semua repo publik `xein` ter-fetch, types strict, design tokens final |
| 2 | Halaman Utama & Projects | `index.astro`, `projects/index.astro` (grid + filter), `projects/[slug].astro` | Grid responsif, filter bahasa/topik/search jalan, URL sync, detail page render README benar |
| 3 | About & Contact | `about.astro`, `contact.astro`, profile.json, social links | Bio, skills, timeline, foto tampil; email & social link jalan |
| 4 | Polish & Deploy | SEO, meta tags, sitemap, GitHub Actions workflow, custom domain config | Lighthouse ≥ 90, deploy otomatis jalan, custom domain resolve, CSP header |

---

## 9. Risiko & Mitigasi
| Risiko | Probabilitas | Dampak | Mitigasi |
|--------|--------------|--------|----------|
| GitHub API rate limit (5000/hr) | Rendah | Build gagal | Cache response di Actions (`actions/cache`), fallback ke data lokal kalau gagal |
| Repo > 100, build lambat | Sedang | Build time > 3 menit | Pagination di GraphQL query, parallel fetch, hanya ambil field yang perlu |
| README rendering broken (HTML injection) | Rendah | XSS / layout rusak | Sanitize dengan `rehype-sanitize` / DOMPurify, allowlist tag safe |
| Design tokens tidak konsisten | Sedang | UI kacau | Generate `tokens.css` dari `design-tokens.md` via script, import di global.css |
| GitHub Pages deploy gagal | Rendah | Site down | Workflow dengan retry, artifact upload, manual trigger fallback |

---

## 10. Pertanyaan Terbuka
- [ ] **Custom domain**: Sudah punya domain? (mis: `xein.dev`) — butuh config CNAME & DNS
- [ ] **Foto profil**: Pakai avatar GitHub otomatis atau foto custom? (siapkan file di `public/`)
- [ ] **Featured projects**: 3 proyek mana yang mau di-feature di Home? (manual pick via `profile.json`)
- [ ] **Contact form**: Mau pakai Netlify Forms (gratis 100 submit/bln) atau cukup mailto: link?
- [ ] **Analytics**: Mau tambah Plausible/Umami nanti? (siapkan slot di layout)
- [ ] **Bahasa UI**: Hanya Indonesia atau butuh toggle English? (MVP: Indonesia only)