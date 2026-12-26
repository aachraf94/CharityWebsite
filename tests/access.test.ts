import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

// Layouts are not a security boundary, so each page and each action must check the role itself.
const guarded = /^\s*(const \w+ = )?await requireRole\(/;

it("checks the role first in every admin page", () => {
  const pages = globSync("src/app/admin/**/page.tsx");
  expect(pages).not.toHaveLength(0);
  for (const page of pages) {
    const body = readFileSync(page, "utf8").split(/export default async function \w+\([^)]*\) \{\r?\n/)[1];
    expect(body, page).toMatch(guarded);
  }
});

it("checks the role first in every admin action", () => {
  const actions = readFileSync("src/app/admin/actions.ts", "utf8")
    .split(/^export /m)
    .slice(1);
  expect(actions).not.toHaveLength(0);
  for (const action of actions) {
    const [signature, body] = action.split(/\) \{\r?\n/);
    expect(body, signature).toMatch(guarded);
  }
});
