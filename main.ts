import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The leap-day date makes Earth's expired warranty literally overdue by four years.
const prediction =
  "February 29, 2028: Earth's leap-year warranty expires, ending the world; support says, \"Call back in four years.\"";

const outputFileName = "entry.txt";

async function writeEntry(outputDirectory: string): Promise<void> {
  await mkdir(outputDirectory, { recursive: true });

  const outputPath = join(outputDirectory, outputFileName);

  await writeFile(outputPath, `${prediction}\n`, "utf8");
}

async function main(): Promise<void> {
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  await writeEntry(outputDirectory);
}

await main();
