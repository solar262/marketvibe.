#!/usr/bin/env node
/**
 * Read-only proof-of-source check for the official England Planning Data API.
 * Makes public GET requests only. No Supabase connection, writes, credentials,
 * ingestion, or customer data are used.
 *
 * Usage: node scripts/uk-property-source-check.mjs [local-planning-authority]
 */
const BASE = "https://www.planning.data.gov.uk";
const authorityName = process.argv.slice(2).join(" ").trim() || "Lambeth";
const timeoutMs = 20_000;

async function getJson(path) {
  const response = await fetch(new URL(path, BASE), {
    headers: { accept: "application/json", "user-agent": "MarketVibeReadOnlySourceAudit/1.0" },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`GET ${path} returned HTTP ${response.status}`);
  return response.json();
}

function rows(payload) {
  if (Array.isArray(payload)) return payload;
  for (const key of ["entities", "datasets", "results", "data"]) {
    if (Array.isArray(payload?.[key])) return payload[key];
  }
  return [];
}

function field(row, ...names) {
  for (const name of names) {
    if (row?.[name] !== undefined && row[name] !== null && row[name] !== "") return row[name];
  }
  return null;
}

function safeRecord(row) {
  return {
    name: field(row, "name"),
    reference: field(row, "reference"),
    entity: field(row, "entity"),
    dataset: field(row, "dataset"),
    start_date: field(row, "start-date", "start_date"),
    end_date: field(row, "end-date", "end_date"),
    planning_permission_status: field(row, "planning-permission-status", "planning_permission_status"),
    planning_permission_date: field(row, "planning-permission-date", "planning_permission_date"),
    site_category: field(row, "site-category", "site_category"),
    ownership_status: field(row, "ownership-status", "ownership_status"),
    point: field(row, "point"),
    organisation_entity: field(row, "organisation-entity", "organisation_entity"),
  };
}

const report = {
  checked_at: new Date().toISOString(),
  source: BASE,
  mode: "read_only_public_get",
  authority_requested: authorityName,
  writes_performed: false,
};

try {
  const [datasetPayload, authorityPayload] = await Promise.all([
    getJson("/dataset/brownfield-land.json"),
    getJson("/entity.json?dataset=local-planning-authority&limit=500&field=name&field=entity"),
  ]);
  const dataset = rows(datasetPayload)[0] || datasetPayload?.dataset || datasetPayload;
  const authorities = rows(authorityPayload);
  const authority = authorities.find((item) =>
    String(field(item, "name") || "").toLowerCase() === authorityName.toLowerCase()
  );
  if (!authority) {
    throw new Error(`Local planning authority not found: ${authorityName}. API returned ${authorities.length} authority rows.`);
  }
  const authorityEntity = field(authority, "entity");
  if (!authorityEntity) throw new Error("Authority response did not contain an entity identifier.");

  const query = new URLSearchParams({
    dataset: "brownfield-land",
    geometry_entity: String(authorityEntity),
    geometry_relation: "within",
    limit: "100",
  });
  const sitesPayload = await getJson(`/entity.json?${query.toString()}`);
  const sites = rows(sitesPayload).map(safeRecord);
  const licence = String(field(dataset, "licence", "license") || "");
  const attribution = String(field(dataset, "attribution") || "");
  const collectorLastRan = field(dataset, "collection-start-date", "last-collected", "last_collected");
  const newDataLastFound = field(dataset, "last-updated", "last_updated", "new-data-last-found");

  Object.assign(report, {
    status: "completed",
    dataset: {
      name: field(dataset, "name") || "Brownfield land",
      total_entities: field(dataset, "entity-count", "entity_count", "count"),
      data_providers: field(dataset, "provider-count", "provider_count"),
      licence,
      attribution,
      collector_last_ran: collectorLastRan,
      new_data_last_found: newDataLastFound,
      commercial_reuse_basis_detected: /open government licence|ogl/i.test(licence),
    },
    authority: {
      name: field(authority, "name"),
      entity: authorityEntity,
    },
    result_count: sites.length,
    sample_records: sites.slice(0, 10),
    limitations: [
      "Brownfield register entries are site inventory/context, not automatically new or actionable leads.",
      "Each site requires lifecycle, permission, ownership and current-source verification.",
      "This check does not establish nationwide UK coverage.",
      "No records were inserted into any database.",
    ],
  });
} catch (error) {
  report.status = "failed";
  report.error = error instanceof Error ? error.message : String(error);
  process.exitCode = 1;
}

process.stdout.write(JSON.stringify(report, null, 2) + "\n");
