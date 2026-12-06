import { spawnSync } from "node:child_process";

const result = spawnSync("npm", ["audit", "--json"], {
  encoding: "utf8",
  maxBuffer: 20 * 1024 * 1024,
});

let report;
try {
  report = JSON.parse(result.stdout || "{}");
} catch {
  console.error("Could not parse npm audit output.");
  console.error((result.stderr || result.stdout || "").slice(0, 4000));
  process.exit(0);
}

const vulnerabilities = Object.entries(report.vulnerabilities || {}).map(([name, item]) => ({
  name,
  severity: item.severity,
  direct: item.isDirect,
  affectedRange: item.range,
  fixAvailable: item.fixAvailable,
  advisories: (item.via || []).map((entry) =>
    typeof entry === "string"
      ? entry
      : {
          name: entry.name,
          title: entry.title,
          url: entry.url,
          range: entry.range,
          cvss: entry.cvss?.score,
        },
  ),
}));

console.log(
  JSON.stringify(
    {
      totals: report.metadata?.vulnerabilities || {},
      vulnerablePackages: vulnerabilities,
    },
    null,
    2,
  ),
);

// This is a diagnostic step; do not hide the report by failing before the
// application build can run.
process.exit(0);
