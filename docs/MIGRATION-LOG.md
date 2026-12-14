# Журнал sale-ui → sale-next

Разовые скрипты переноса сохранены в истории Git. [Codemod маршрутов](https://github.com/lotexteam/server-shop-sale-next/blob/193596742baac2838fb3e97113e31271b04b05d3/scripts/codemod-router.mjs) · [Добавление use client](https://github.com/lotexteam/server-shop-sale-next/blob/193596742baac2838fb3e97113e31271b04b05d3/scripts/add-use-client.mjs)

## 2026-11-20 — перенос SEO-хардненинга store-server-next (аудит 49/F)

Тот же аудит (15 critical / 42 warning) закрыт и на этом скине. Общая причина
трёх critical: Next 16 **стримит** метаданные — `<title>`, `<meta>`,
`<link rel=canonical>` доезжали в `<body>`; route-level `app/loading.tsx`
отправлял оболочку с HTTP 200 до готовности страницы (контент уезжал в
`<div hidden>` → thin content, `notFound()` → soft-404).

- `next.config.ts`: `htmlLimitedBots: /.*/`, `poweredByHeader: false`,
  `headers()` с HSTS/XFO/nosniff/CSP/COOP/Referrer/Permissions
  (`src/lib/security-headers.ts`), `NEXT_PUBLIC_SITE_URL`, GEO-rewrites
  (`/AGENTS.md`, `/index.md`, `/.well-known/mcp.json`, `agent-card.json`).
- `app/loading.tsx` удалён: страница рендерится целиком в первом ответе.
- `app/layout.tsx`: серверный снимок контактов/подвала (`src/lib/chrome-server.ts`),
  skip-link и `<main id="main">`, `<link rel="llms">`.
- `src/lib/seo-page.tsx`: og:image-фолбэк (лого скина), описание 120–160,
  enrichment JSON-LD (`src/lib/seo-jsonld.ts`) — @id, logo, contactPoint,
  address, sameAs, dateModified.
- `src/lib/server-data.ts`: `trimProductsForCards` — карточная проекция
  в SSR-списках (легче HTML, выше text-to-HTML).
- `Footer.tsx`: ссылки только на существующие страницы, h2 вместо h4,
  подписи/autocomplete, share-кнопки, `/terms` и `/editorial-policy`,
  контакты в `<address>` (первый HTML).
- Новые страницы/файлы: `/terms`, `/editorial-policy` (текст из
  `GET /api/v1/pages/{slug}`), `/AGENTS.md`, `/index.md`,
  `/.well-known/mcp.json`, `/.well-known/agent-card.json`
  (прокси бэкенда через `src/lib/backend-proxy.ts`).
- **Правило:** контакты, юр-данные, тексты страниц и AI-манифесты живут в CMS
  (server-shop) — во фронтенде только рендер и прокси.

## 2026-10-24 — per_page cap 100 + 429 retry (контракт API, server-shop)

Backend оптимизации (server-shop, 2026-10-24) поднял cap `per_page` у
`GET /api/v1/products` с 500 до **100** — см. `server-shop/docs/STOREFRONT-API.md`.

- `src/lib/api.ts`: дефолт `fetchProducts` `per_page ?? 250` → `?? 100`.
- `src/lib/server-data.ts`: дефолт `fetchProductsServer` `per_page ?? 250` → `?? 100`.
- `src/hooks/useCatalogProducts.ts`: `fetchAllCatalogPages()` pageSize 250 → 100
  (полная догрузка каталога в память теперь по 100 на страницу; клиентский
  лимит `MAX_PUBLIC_GETS=3` + интервал 120 мс уже сглаживают поток).
- `src/lib/api.ts`, `request()`: при **429** на GET — один retry после
  `Retry-After` (дефолт 1.5 с, потолок 15 с). Лимит storefront 60/min;
  rapid-смена фильтров и полная загрузка каталога могли утыкаться в него.

## 2026-10-08 — Styled preflight 404

Preflight 404 теперь отдаёт полноценную inline-styled брендированную страницу вместо технического HTML: логотип, крупный код 404, текст, адаптивные кнопки «На главную» и «В каталог». HTTP status, noindex и fail-open поведение сохранены.

## 2026-10-08 — Preflight 404 для dynamic SEO URL

Добавлен middleware preflight для `/product/*`, `/catalog/*` и `/blog/*`: при явном `kind=not_found` от Laravel `/seo/document` он возвращает HTTP 404 до начала Next streaming. При timeout, сетевой ошибке, redirect или существующей странице запрос передаётся дальше без изменения поведения. Проверено на standalone с production API: отсутствующая категория — 404, существующий товар — 200.

## 2026-10-08 — Зеркальный SEO SSR-аудит

Во всех трёх Next-витринах убрана внешняя Suspense-граница вокруг page tree, а подтверждённый `kind=not_found` обрабатывается также в `generateMetadata` до рендера body. Неиспользуемый клиентский `fetchSeoDocument` удалён; серверный SEO-контракт Laravel и локальная Header Suspense-граница сохранены. `typecheck` и `build` прошли. HTTP 200 с телом 404 требует отдельной проверки после production deploy из-за streaming-ограничения Next 16.


Пилот и полный рецепт со всеми уроками — `server-shop-sp-next/docs/MIGRATION-LOG.md`.
Здесь только отличия sale-витрины и последующие волны.

## 2026-12-14 — перенос выбора между базовыми платформами

При смене платформы конфигуратор сохраняет комплектующие, доступные в новых
слотах, и снимает недоступные без автоматической подстановки другого
default-товара. Поведение синхронизировано с остальными витринами.

## Отличия от пилота (sp-next)

- Шрифты: **Roboto Condensed** (300/400/500/700, cyrillic+latin) вместо Inter Variable.
- `src/lib/server-data.ts` (SEO/перф-волна 2026-09-23): имена серверных хелперов
  отличаются от sp-next — `getProductServer`, `fetchProductsServer({page, per_page})`,
  `getCategoriesServer`, `applyCatalogFilter`.
- `CatalogPage` дополнительно принимает `initialTotal` (SSR-текст «Найдено N товаров»).
- В sale-витрине есть свои страницы/компоненты без аналога в sp-next: `proposal`,
  `contacts`, `info/ProposalPage`.

## SEO/перф-волна 2026-09-23 — SSR-контент, честный 404, dedup fetch

План и статус: `server-shop/docs/SEO-PERF-NEXT-PLAN-2026-09.md` (раздел «Статус выполнения»).

- ✅ **P0.1 контент в SSR-HTML**: `src/lib/server-data.ts` (те же endpoint'ы, что у
  клиентских хуков), `initialProduct`/`initialProducts`/`initialCategories`/`initialTotal`
  в `ProductPage`/`CatalogPage`/`HomePage`, подключено в `app/{page,catalog,catalog/[slug],product/[slug]}`.
- ✅ **P0.2 честный 404**: `kind=not_found` больше не сворачивается в `null`,
  `pageSeo` отдаёт `notFound: boolean`, страницы зовут `notFound()`.
- ✅ **P0.3 dedup**: `pageSeo = cache(pageSeoImpl)` + `force-cache`/`revalidate 60`
  для `/settings/site`; `/seo/document` — `no-store`.
- ✅ **P1.4** клиентский `usePageMeta` убран из ProductPage/ArticlePage/ContactsPage/
  ProposalPage/ConfigurableProductView, оставлен только в `NotFoundPage`.
- ✅ **P1.2 framer-motion убран из бандла.** Библиотека импортировалась в 5 клиентских
  файлов (`ProductCard`, `layout/MegaMenu`, `ui/toast`, `compare/CompareBar`,
  `views/NotFoundPage`) и ехала в бандле каждой страницы. Анимации переведены на CSS
  (`src/index.css`: `menu-/toast-/bar-/pop-in|out`) + новый хук `src/hooks/usePresence.ts`
  (держит элемент в DOM, пока играет CSS-выход; у тостов — свой список `leaving`).
  Классы уважают `prefers-reduced-motion`. `tsc --noEmit` — 0 ошибок; `next build` —
  «Compiled successfully». Отличия от sp-next: здесь нет `WhyStorySection` и framer в
  `Header`, поэтому направленные `story-enter-*` не добавлялись.
- ✅ **Наблюдаемость серверного слоя** (инцидент стенда 2026-09-23): `serverGet` в
  `src/lib/seo-server.ts` (обе ветки — `no-store` и `force-cache`) и
  `src/lib/server-data.ts` больше не глушит причину деградации — пишет
  `[seo-server]`/`[storefront-server] <path> → HTTP <status>` или `сбой запроса: …`
  в лог витрины (`docker logs`). В `seo-server` тело читается и на 404/410:
  `SeoDocumentBuilder` может отдать документ (`kind`/`http_status`) таким статусом —
  это факт отсутствия (страница отдаёт `notFound()`), а не сбой API. `404` на
  `/products/{slug}` намеренно не логируется — штатное «нет товара».
  Разбор: `server-shop/docs/ai-agent/updates/2026-09-23-caddy-reload-after-frontend.md`.
- ✅ **Caddy на стенде перечитан** (2026-09-23): боты получают 200 (было 404 от
  Laravel на удалённый `/seo/html`), `@static_media` применился. Корень — невалидный
  Caddyfile (`handle` принимает один матчер), разбор в `server-shop/docs/ai-agent/updates/`.
- ✅ **P1.1 — кэш серверных данных**: `src/lib/server-data.ts` вместо `cache:"no-store"`
  использует `next:{revalidate}` — категории 300 c, карточка/список товара 60 c;
  SSR больше не обходит API на каждый запрос.
- ⏳ Осталось: HTML/ISR-кэш страниц (P1.1), P1.5 шрифты (Roboto ×20 файлов — аудит
  подмножеств), настоящий 410 (сейчас 404+noindex).

## 2026-11-17 — Описания с HTML: форматирование на витрине

Описания товаров и категорий хранятся с HTML-разметкой (редактор, ИИ, импорт), но
вкладка «Описание» на странице товара выводила их как обычный текст в
`whitespace-pre-wrap` — теги были видны, форматирование терялось. `prose` при
этом не работал: Tailwind typography в проекте не подключён.

- `src/components/common/RichText.tsx` — единый рендерер HTML + markdown
  (`react-markdown` + `remark-gfm` + `rehype-raw` + `rehype-sanitize`; схема
  расширена на `target/rel`, размеры и `alt` картинок, `colspan/rowspan`
  таблиц, `open` у `<details>`). Текст без HTML сохраняет переносы строк.
- `src/lib/rich-text.ts` — `isHtml()`, `stripHtml()`, `stripMarkdown()`,
  `plainText()` для коротких сносок.
- `src/index.css` — блок `.rich-text` (заголовки, списки, таблицы, картинки,
  цитаты, `<details>`), т.к. typography-плагина нет.
- Страница товара и конфигуратор переведены на `RichText`; карточки категорий,
  мега-меню, поиск и краткое описание показывают `plainText(...)` в `line-clamp`.

Фиды Avito/Яндекс Маркет больше не решают за витрину: формат описания —
настройка фида `description_html` (backend).
