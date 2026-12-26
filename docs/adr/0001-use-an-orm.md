# 1. Use an ORM (Prisma) with PostgreSQL

**Status:** accepted · **Proposed by:** Chamel Nadir Bouacha

## Context

The original server wrote its MySQL queries by hand, in a single 1,593-line file. The 15 tables had no foreign keys, and
amounts and dates were stored as text. The database itself was only described by a dump.

## Decision

Describe the data in one Prisma schema, on PostgreSQL. Migrations are generated from it and committed.

## Consequences

- Queries are typed, so a schema change that breaks the code fails at compile time.
- Relations, unique keys and enums are enforced by the database.
- Rules that Prisma cannot express (`CHECK` constraints) are written in SQL in the migrations.
- Row locks still need a few lines of raw SQL. They use tagged templates, which are parameterised.
