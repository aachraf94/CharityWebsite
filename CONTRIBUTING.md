# Contributing

Thank you for helping! Questions and ideas are welcome in the issues.

1. Pick or open an issue, so the change can be discussed first.
2. Create a branch from `master` (`feat/…`, `fix/…`, `docs/…`).
3. Follow the [README](README.md) to run the project.
4. Before you push, run:

   ```bash
   npm run format && npm run lint && npm run typecheck && npm test
   ```

5. Open a small, focused pull request. CI must be green.

## Conventions

- Business rules live in `src/features/<domain>/service.ts` and are covered by tests.
- Every form is validated on the server with a Zod schema.
- Every admin page **and** every admin action calls `requireRole`.
- The code is in English, the interface is in French.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org).
- Never commit secrets or real personal data. Demo data must be fictional.

Please be kind and respectful. Harassment or insults are not accepted.
