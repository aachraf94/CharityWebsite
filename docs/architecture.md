# Architecture

One Next.js application serves the pages and the server actions. PostgreSQL is the only other service.

```mermaid
flowchart LR
    Browser --> Pages["Pages (server components)"]
    Browser -->|forms| Actions["Server actions"]
    Browser -->|sign in, sign up| Auth["/api/auth (Better Auth)"]
    Actions -->|"role check + Zod"| Services["src/features/*/service.ts"]
    Pages --> Services
    Services --> Prisma
    Auth --> Prisma
    Prisma --> DB[(PostgreSQL)]
```

## Where rules are enforced

| Rule                                                  | Where                                        |
| ----------------------------------------------------- | -------------------------------------------- |
| Shape of the input                                    | Zod schemas in `src/features/*/schema.ts`    |
| Who can do what                                       | `requireRole` in every admin page and action |
| Capacity of events, stock levels, single confirmation | Transactions in the services                 |
| Positive quantities, donation value matching its type | `CHECK` constraints in the database          |

## Privacy

Beneficiaries and donors never appear on public pages, which only show needs and aggregated figures.

## From the original schema

| Original tables                            | Now                                   |
| ------------------------------------------ | ------------------------------------- |
| `users`, `enattente`                       | `User` with a `status`                |
| `besoins`, `necessiteux`                   | `Need`, `Beneficiary`                 |
| `don`, `donators`, `autre`, `transactions` | `Donation`                            |
| `events`, `participant`                    | `Event`, `EventRegistration`          |
| `stock`                                    | `StockItem`, `StockMovement`          |
| `blogs`                                    | `Post`                                |
| `refresh_token`                            | `Session`                             |
| `photos`                                   | `image` on `Need`, `Event` and `Post` |
| feedback e-mails                           | `ContactMessage`                      |
| `notifications`                            | Not rebuilt yet, see the issues       |
