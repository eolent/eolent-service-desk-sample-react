import { createClientFor } from "@eolent/api-client";
import type { ClientOf, ClientOptions } from "@eolent/api-client";
import type { FilterableProperties } from "./generated/desk-filterable.ts";
import type { SortableProperties } from "./generated/desk-sortable.ts";
import type { components, operations, paths } from "./generated/desk-schema.ts";

/** The client of the service desk host (Helpdesk, CRM and Parties): typed from `openapi/service-desk.v1.json`, the golden description of eolent-service-desk-sample-dotnet. */
export type DeskClient = ClientOf<paths, FilterableProperties, SortableProperties>;

/** Creates the client of the service desk host; the options are those of `createClient`. */
export function createDeskClient(options: ClientOptions): DeskClient {
  return createClientFor<paths, FilterableProperties, SortableProperties>(options);
}

export type {
  components as DeskComponents,
  FilterableProperties as DeskFilterableProperties,
  SortableProperties as DeskSortableProperties,
  operations as DeskOperations,
  paths as DeskPaths,
};
