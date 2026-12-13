// Bitcoin next Friday: one exact number, one positioning reason.
// Spot near $47.7k after a ~10% weekly rebound; futures still net short,
// so covering shorts, not fresh sellers, set the marginal price.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const call = {
  price: 51240,
  reason:
    "a 10% weekly rebound into still-net-short futures leaves covering shorts, not spot sellers, setting the marginal price",
};
const line = `BTC $${call.price.toLocaleString("en-US")} next Friday: ${call.reason}.`;

if ([...line].length > 160) throw new Error("over 160 chars");
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
await writeFile(join(dir, "entry.txt"), line + "\n", "utf8");
console.log([...line].length, line);
