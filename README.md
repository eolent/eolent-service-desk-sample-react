# eolent-service-desk-sample-react

The screens of an IT service desk for one department of a fictional company, **Northwind Works**, built on [Eolent](https://github.com/eolent/eolent): the shell of the frontend kit, the platform modules (identity, tenants, audit) and the add-ons [Helpdesk](https://github.com/eolent/eolent-helpdesk-react), [CRM](https://github.com/eolent/eolent-crm-react) and [Parties](https://github.com/eolent/eolent-parties-react), all from their **published npm packages**, exactly as a customer's application would use them. Its backend is [eolent-service-desk-sample-dotnet](https://github.com/eolent/eolent-service-desk-sample-dotnet).

**This is a sample, not for production.** The backend signs in with test tokens, mail stays in memory, and the data is invented.

## Who signs in

The sign-in page offers the five people of the company, one click each:

| Person              | Role                 | Sees                                                                                      |
| ------------------- | -------------------- | ----------------------------------------------------------------------------------------- |
| `ana`, `boris`      | employee (requester) | the portal: their own tickets only                                                        |
| `cecilie`, `daniel` | service-desk agent   | the ticket inbox, the knowledge base, saved replies, e-mail templates                     |
| `eva`               | head of IT           | everything of the agents, and reports, teams, rules, lists and the administration screens |

What each person sees follows the permissions the backend grants; the screens only offer what it allows.

## Run it

Start the backend and seed it (see its README: `scripts/seed.mjs`), then:

```bash
pnpm install
EOLENT_DESK_TOKENS_FILE=/path/to/tokens.env pnpm dev   # http://localhost:5173
```

`EOLENT_DESK_API_URL` is where the backend listens (default `http://localhost:8080`); the dev server proxies `/api` to it and offers the test tokens on the sign-in page.

```bash
pnpm check                  # types, lint, format, generated types, unit tests
```

`openapi/service-desk.v1.json` is a copy of the backend's golden description; the client types in `src/generated` are generated from it (`pnpm api:refresh <path or URL>`, then `pnpm api:generate`).

## Not yet

The browser walk through (Playwright against the running backend), screenshots, and the Czech screens (the add-on screens show English until the release that carries the twelve languages) are later steps of the plan, [SERVICE-DESK-SAMPLE-PLAN.md](https://github.com/eolent/strategy/blob/main/SERVICE-DESK-SAMPLE-PLAN.md).

## Licence

Apache-2.0. See [LICENSE](LICENSE).
