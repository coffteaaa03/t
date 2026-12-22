const fs = require("fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(inputDir + "/" + inputName, "utf8");
const rows = text.split("\n").slice(0, -1);

// Padding every digit run to 99 chars makes plain string order match
// numeric order for runs of any length, leading zeros included.
function sortKey(row: string): string {
  const padded = row.replace(/\d+/g, (digits) => digits.padStart(99, "0"));
  return padded.split("\t")[1];
}

rows.sort((a, b) => {
  const keyA = sortKey(a);
  const keyB = sortKey(b);
  if (keyA < keyB) return -1;
  if (keyA > keyB) return 1;
  return 0;
});

const outputName = inputName.slice(0, -2) + "out";
fs.writeFileSync(outputDir + "/" + outputName, rows.join("\n") + "\n");
