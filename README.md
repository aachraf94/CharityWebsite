<p align="center"><img src="docs/images/logo.png" alt="Cœur Espoir" width="280"></p>

<h1 align="center">Cœur Espoir</h1>

<p align="center"><b>A website for charities: needs, donations, events, volunteers, stock and public impact figures.</b></p>

<p align="center">
  <a href="https://github.com/aachraf94/CharityWebsite/actions/workflows/ci.yml"><img src="https://github.com/aachraf94/CharityWebsite/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license"></a>
</p>

![Home page](docs/images/home.jpg)

> The interface is in French. The "Fondation Cœur Espoir" is fictional and no payment is ever collected.

| Needs                           | Donation                         |
| ------------------------------- | -------------------------------- |
| ![Needs](docs/images/needs.jpg) | ![Donation](docs/images/don.jpg) |

| Impact                            | Dashboard                           |
| --------------------------------- | ----------------------------------- |
| ![Impact](docs/images/impact.jpg) | ![Dashboard](docs/images/admin.jpg) |

## Features

- **Needs** by priority, with the quantity already received
- **Donations**: money or in-kind pledges, confirmed by an administrator on reception
- **Events** with online registration that never exceeds the capacity, even with simultaneous requests
- **Stock** where every movement is logged and the level can never become negative
- **Members**: sign-up requests reviewed by an administrator, with volunteer, member and admin roles
- **Blog**, **contact messages** and an **impact** page built from confirmed donations only

## Stack

Next.js 16 · React 19 · TypeScript · PostgreSQL · Prisma 7 · Better Auth · Zod · Tailwind CSS 4 · Vitest

## Getting started

You need Node.js 24+ and Docker.

```bash
git clone https://github.com/aachraf94/CharityWebsite.git
cd CharityWebsite
cp .env.example .env      # then set BETTER_AUTH_SECRET
npm install
docker compose up -d      # PostgreSQL
npm run db:deploy         # create the tables
npm run db:seed           # fictional demo data
npm run dev               # http://localhost:3000
```

No Docker? Run `npx prisma dev` and copy the URL it prints into `DATABASE_URL`.

The seed creates `admin@example.org`, `member@example.org` and `volunteer@example.org`.
Their password is the `SEED_PASSWORD` value of your `.env`.

## Project structure

```
src/app/         pages, layouts and server actions
src/features/    business rules, one folder per domain (validation + service)
src/components/  shared interface components
src/lib/         database client, authentication, helpers
prisma/          schema, migrations and demo data
tests/           unit tests and integration tests on a real PostgreSQL
docs/            architecture and decisions
```

See [docs/architecture.md](docs/architecture.md) for the design.

## Contributing

Contributions are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md) and pick a
[good first issue](https://github.com/aachraf94/CharityWebsite/labels/good%20first%20issue).
If you like the project, a star helps other people find it.

## Authors

Built in 2023 as a second-year project (2CP) at ESI Algiers, then rebuilt in 2026 on a modern stack with the same visual identity.

- [Achraf Abdelkebir](https://github.com/aachraf94)
- [Sami Baiteche](https://github.com/Samibaiteche)
- [Amine Melzi](https://github.com/Amine1820)
- [Chamel Nadir Bouacha](https://github.com/Chamiln17), who proposed the move to an ORM
- [Mohamed Aniss Benstaali](https://github.com/0xuchihamabben)
- [Yahia Abdeldjalil Benyahia](https://github.com/yahia-abdeldjalil)

The 2023 version stays available under the tag [`v1-2023`](https://github.com/aachraf94/CharityWebsite/tree/v1-2023).
The 2026 version is developed with AI assistance.

## License

The code is under the [MIT](LICENSE) license. The photos come from the 2023 project and are not covered by it:
replace them before using the site for a real charity.
