# server-shop-sale-next

Next.js 16 витрина sale-server.ru для МВГ Групп. Особенности скина, в том числе маршрут `/proposal`, описаны в [README](README.md).

## Где менять код

- `app/` · маршруты App Router, серверный рендеринг, метаданные и обработчики API.
- `src/views/` и `src/components/` · страницы и общие компоненты. `src/lib/api.ts` · клиент Laravel API.
- `middleware.ts` · редиректы и HTTP-заголовки. `public/` · статические файлы и шрифты.
- `Dockerfile`, `docker-compose*.yml`, `.github/workflows/` · сборка и деплой. `scripts/copy-maplibre-worker.mjs` вызывается из Dockerfile.

Открой [общий контракт Storefront API](https://github.com/lotexteam/server-shop/blob/main/docs/STOREFRONT-API.md) перед изменением API-запросов или SSR. Локальная копия находится в соседнем `server-shop/docs/`. Для общей правки проверь `server-shop-sp-next` и `store-server-next`. [Карта витрин](https://github.com/lotexteam/server-shop/blob/main/docs/STOREFRONTS.md)

## Проверки

Установи зависимости через `npm ci`. Запусти `npm run typecheck` и `npm run build` по области изменений. CI использует Node.js 20 и переменные API из [workflow](.github/workflows/ci.yml). Шаблоны окружения хранятся в [`.env.example`](.env.example) и [`.env.prod.example`](.env.prod.example). История переноса с Vite собрана в [журнале миграции](docs/MIGRATION-LOG.md).
