import {
  getAllWriteUps,
  getCertificates,
  getJourney,
  getTools,
} from "../lib/content";

function assertUnique(values: string[], label: string) {
  const seen = new Set<string>();

  for (const value of values) {
    if (seen.has(value)) {
      throw new Error(`${label}: "${value}" duplikat`);
    }
    seen.add(value);
  }
}

function main() {
  const writeUps = getAllWriteUps();
  const published = writeUps.filter((writeUp) => !writeUp.draft);
  const featured = published.filter((writeUp) => writeUp.featured);
  const journey = getJourney();
  const certificates = getCertificates();
  const tools = getTools();

  if (featured.length > 1) {
    throw new Error(
      `content/write-ups: featured hanya boleh satu artikel, ditemukan ${featured.length}`,
    );
  }

  assertUnique(
    journey.map((entry) => entry.id),
    "content/data/journey.ts: id",
  );
  assertUnique(
    certificates.map((certificate) => certificate.id),
    "content/data/certificates.ts: id",
  );
  assertUnique(
    writeUps.map((writeUp) => writeUp.slug),
    "content/write-ups: slug",
  );
  assertUnique(
    tools.map((tool) => tool.id),
    "content/data/tools.ts: id",
  );

  console.log(
    [
      "Konten valid.",
      `${writeUps.length} write-up (${published.length} published, ${writeUps.length - published.length} draft).`,
      `${journey.length} journey.`,
      `${certificates.length} certificate.`,
      `${tools.length} tool.`,
    ].join(" "),
  );
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
