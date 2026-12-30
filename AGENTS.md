# AGENTS.md

Guidance for AI coding agents (and humans) working in this repository.

## What this repository is

A sample application on the published `@eolent/*` npm packages: the IT service desk of one department (`src`, Vite and React) with the Helpdesk, CRM and Parties add-ons. It is the frontend of `eolent-service-desk-sample-dotnet`. The plan is [SERVICE-DESK-SAMPLE-PLAN.md](https://github.com/eolent/strategy/blob/main/SERVICE-DESK-SAMPLE-PLAN.md). It is an application, not a package: nothing here is published, and it must use only what a customer's application could use (the published packages, no workspace links to the kit or to the add-ons).

## Layout

```
src/                 the application (App.tsx, main.tsx, desk-client.ts: the typed client of the backend)
src/generated/       types generated from openapi/service-desk.v1.json (do not edit; pnpm api:generate)
openapi/service-desk.v1.json  copy of the backend's golden description (CI diffs it against eolent-service-desk-sample-dotnet)
```

## Rules

1. Versions are exact and set in `package.json` (the kit at one version, each add-on at its own release); raise them by hand, together with the backend's.
2. After the backend's description changes: `pnpm api:refresh ../eolent-service-desk-sample-dotnet/openapi/service-desk.v1.json`, `pnpm api:generate`.
3. Sign off every commit (`git commit -s`). Never commit secrets or personal data; sample data uses invented names and `example.com`, `*.example` and `*.test`.
4. Before you build a new feature, check the hub's [list of planned commercial add-ons](https://github.com/eolent/eolent/blob/main/docs/free-and-commercial.md#planned-commercial-add-ons). A feature on it is not added to the open-source repositories; tell the person you work for instead (hub [ADR 0028](https://github.com/eolent/eolent/blob/main/docs/adr/0028-commercial-features-and-contributions.md)). If you cannot read the list, ask that person before you build the feature.

## Checks before proposing a change

```bash
pnpm check
```
