# Commands run (from scratch)

> Project root: `/home/khuntunlar/personal-finance-tracker-with-nextjs-mysql`

## Scaffold Next.js app

```bash
npm create next-app@latest web -- --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

## Install Prisma + MySQL driver

```bash
cd web
npm i prisma @prisma/client mysql2
npx prisma init --datasource-provider mysql
```

## Prisma (generate / migrate)

```bash
cd web
npx prisma migrate dev --name init   # attempted; failed here (MySQL not reachable on localhost:3306)
npx prisma generate
```

## Prisma fix (downgrade to v6)

```bash
cd web
npm i prisma@^6 @prisma/client@^6
```

## Install app dependencies

```bash
cd web
npm i next-auth bcryptjs zod react-hook-form @hookform/resolvers sonner lucide-react date-fns recharts
```

## Lint

```bash
cd web
npm run lint
```
