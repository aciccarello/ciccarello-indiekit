/**
 * Fetch microformats data for a given URL and convert it to JF2.
 * Util for writing test fixtures.
 * Usage: node get-reference-for-test.js <URL>
 */
import { mf2tojf2 } from "@paulrobertlloyd/mf2tojf2";

const url = process.argv[2];

if (!url) {
  console.error("Please provide a URL as the first argument.");
  process.exit(1);
}

const response = await fetch(
  `https://node.microformats.io/?url=${encodeURIComponent(url)}`,
);
const data = await response.json();
console.log("Fetched microformats data:");
console.log(JSON.stringify(data, null, 2));

console.log("\nConverted to JF2:");
const jf2 = mf2tojf2(data);
console.log(JSON.stringify(jf2, null, 2));
