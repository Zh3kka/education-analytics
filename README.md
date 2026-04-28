# Education Analytics Platform

Платформа для магистерского диплома: анализ районов Москвы для открытия нового корпуса университета или колледжа.

Система собирает и нормализует данные об образовательных организациях, программах, местах, стоимости, формах обучения и корпусах, а затем строит количественный рейтинг районов. Рекомендации основаны на числах, а не на субъективных оценках.

## Что входит в проект

- `apps/web` — Next.js интерфейс платформы.
- `apps/api` — NestJS API.
- `apps/worker` — worker для очереди сбора данных.
- `packages/domain` — типы, формулы и аналитика.
- `packages/ingestion` — seed-данные, парсеры и сбор данных.
- `prisma` — схема базы PostgreSQL/PostGIS.
- `docker-compose.yml` — локальная инфраструктура.

В локальном Docker-окружении поднимаются:

- Web-приложение.
- API.
- Worker.
- PostgreSQL + PostGIS.
- Redis.
- pgAdmin.
- Prisma migration/db push service.

## Требования

Для обычного запуска нужен только Docker:

- Docker Desktop.
- Git.

Для разработки без Docker дополнительно нужны:

- Node.js 22.
- pnpm 10.

## Быстрый запуск через Docker

1. Склонируйте репозиторий:

```bash
git clone https://gitlab.com/Zh3kka/education-analytics.git
cd education-analytics
```

2. Создайте локальный `.env`:

```bash
cp .env.example .env
```

3. Запустите весь проект:

```bash
docker compose up --build
```

Первый запуск может занять несколько минут: Docker скачает образы, соберет `web`, `api`, `worker`, поднимет PostgreSQL/PostGIS, Redis и выполнит `prisma db push`.

## Адреса после запуска

- Web: `http://localhost:3000`
- API: `http://localhost:4000`
- Swagger API docs: `http://localhost:4000/docs`
- pgAdmin: `http://localhost:5050`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

## Доступы по умолчанию

pgAdmin:

```text
email: admin@example.com
password: admin
```

PostgreSQL:

```text
host: postgres
port: 5432
database: education_analytics
user: education
password: education
```

Если подключаетесь к PostgreSQL с хост-машины, используйте:

```text
host: localhost
port: 5432
database: education_analytics
user: education
password: education
```

## Как проверить, что все работает

1. Откройте `http://localhost:3000`.
2. Нажмите кнопку `Собрать и пересчитать`.
3. Проверьте таблицу районов, график и список источников.
4. Откройте Swagger: `http://localhost:4000/docs`.
5. Проверьте API endpoint:

```bash
curl http://localhost:4000/analysis/districts
```

6. Проверьте постановку задачи в очередь:

```bash
curl -X POST http://localhost:4000/collection/enqueue \
  -H "Content-Type: application/json" \
  -d '{"recalculate":true}'
```

## Остановка проекта

Остановить контейнеры:

```bash
docker compose down
```

Остановить и удалить локальные volumes с базой и pgAdmin:

```bash
docker compose down -v
```

Используйте `-v` только если хотите полностью очистить локальные данные.

## Повторный запуск после изменений

Если изменился код:

```bash
docker compose up --build
```

Если менялась только схема Prisma:

```bash
docker compose up --build migrate api worker web
```

## Разработка без Docker

1. Установите зависимости:

```bash
pnpm install
```

2. Сгенерируйте Prisma Client:

```bash
pnpm db:generate
```

3. Проверьте типы:

```bash
pnpm typecheck
```

4. Соберите проект:

```bash
pnpm build
```

Для полноценного запуска без Docker нужно отдельно поднять PostgreSQL/PostGIS и Redis, затем указать `DATABASE_URL`, `REDIS_HOST` и `REDIS_PORT` в окружении.

## Полезные команды

Проверка TypeScript во всех workspace:

```bash
pnpm typecheck
```

Сборка всех приложений:

```bash
pnpm build
```

Генерация Prisma Client:

```bash
pnpm db:generate
```

Синхронизация схемы с локальной базой:

```bash
pnpm db:push
```

Миграции для разработки:

```bash
pnpm db:migrate
```

Валидация Docker Compose:

```bash
docker compose config
```

## Данные в MVP

Seed-выборка содержит:

- примерно 50 топ вузов Москвы;
- примерно 50 топ колледжей Москвы;
- корпуса образовательных организаций;
- рейтинг-источники для вузов и колледжей;
- программы, направления, формы обучения, места, цены, вакансии и сигналы спроса.

Важно: seed-данные предназначены для дипломного MVP и демонстрации архитектуры. Для финальной исследовательской версии нужно заменить/дополнить seed автоматическим сбором из официальных источников и рейтингов.

## Логика анализа

Рейтинг района считается по формуле:

```text
opportunity_score =
  demand_score * 0.4 +
  niche_gap_score * 0.3 +
  low_competition_score * 0.2 +
  format_gap_score * 0.1
```

Метрики:

- `demand_score` — количественный сигнал спроса.
- `niche_gap_score` — свободные ниши по направлениям.
- `low_competition_score` — низкая концентрация мест в районе.
- `format_gap_score` — дефицит форм обучения.
- `campusesCount` — количество корпусов в районе.

Веса можно менять в интерфейсе.

## Частые проблемы

### `no matching manifest for linux/arm64/v8`

На Apple Silicon образ PostGIS может не иметь arm64 manifest. В `docker-compose.yml` для `postgres` уже указано:

```yaml
platform: linux/amd64
```

Если Docker все равно ругается, обновите Docker Desktop и повторите:

```bash
docker compose pull
docker compose up --build
```

### API или worker не стартуют после изменений

Пересоберите контейнеры:

```bash
docker compose down
docker compose up --build
```

### Нужно очистить базу и начать заново

```bash
docker compose down -v
docker compose up --build
```

### Порт уже занят

Проверьте, что не запущены другие сервисы на портах:

- `3000`
- `4000`
- `5050`
- `5432`
- `6379`

Можно остановить текущий compose:

```bash
docker compose down
```

## Стек

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- TanStack Table
- Recharts
- React Hook Form
- Zod
- NestJS
- Prisma
- PostgreSQL + PostGIS
- Redis
- BullMQ
- Docker Compose
