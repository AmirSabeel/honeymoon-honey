# Honeymoon Qatar

Bilingual (English and Arabic) honey catalog with WhatsApp ordering.
Next.js and Payload CMS run as one app, with Postgres for data and S3 for photos.

## Run locally

Needs Node 22, Bun and Docker.

```sh
bun install
cp .env.example .env        # then set PAYLOAD_SECRET
docker compose up -d        # Postgres on port 5433
bun run migrate
bun run seed:demo           # or `bun run seed` for no demo offer or demo gift box
bun run dev
```

- Shop: http://localhost:3000
- Admin: http://localhost:3000/admin. The first account created becomes the owner.

## How it works

- **Prices** come from the database when an order is made. The browser only stores product ids and quantities.
- **Sale prices** show only while the homepage offer is on and its end date has not passed.
- **Pages** are cached, and saving anything in the admin refreshes them.
- **Orders** are not stored. The bag opens WhatsApp with a written message, using the number and template in the admin.
- **Roles**: staff manage the catalog and homepage. Only the owner manages users and order settings.

## Products CSV

Import and export are on the Products page in the admin. Use one row per weight, and repeat the `slug` for
each weight of the same product. An import adds and updates products and never deletes them, but it replaces
the weights of every product in the file. If any row is wrong, nothing is saved.

## Change the content model

```sh
bun run generate:types
bun run generate:importmap  # after adding an admin component
bun run migrate:create <name>
bun run migrate
```

Commit the migration. In production, migrations run when the app starts.

## Deploy

Build the image in CI or on your computer, not on the 2 GB server:

```sh
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t <registry>/honeymoon .
```

On the server, put `docker-compose.prod.yml`, `Caddyfile` and a `.env` with `APP_IMAGE`, `DOMAIN`,
`POSTGRES_PASSWORD`, `PAYLOAD_SECRET`, `S3_BUCKET` and `S3_REGION` in one folder, then:

```sh
docker compose -f docker-compose.prod.yml up -d
```

Create the owner account straight away: until one exists, anyone who opens `/admin` can create it.
