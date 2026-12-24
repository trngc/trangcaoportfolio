/**
 * Downloads every image, video and font the site uses into public/.
 *
 *   npm run assets          fetch whatever is missing
 *   npm run assets -- --all fetch everything again
 *
 * It also runs before `npm run build`, so a fresh clone builds on Vercel even if
 * the files are not committed yet. Commit public/media and public/fonts once they
 * are down and the site no longer depends on Framer's servers at all.
 */
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const ORIGIN = "https://framerusercontent.com/";
const FONTSHARE = "third-party-assets/fontshare/wf/";
const CONCURRENCY = 8;
const RETRIES = 3;

const FONTS = {
  "satoshi-400": FONTSHARE + "TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2",
  "satoshi-400-italic": FONTSHARE + "MPIFA4B3XXRNY2MJDGP6GOOOAF6EOCLO/W5E4ZFYPJ3V6JKMBGHB6YMITK6EWS2XA/QOMBWPST76ICDYF6WOBS7SQ7RBT67QW2.woff2",
  "satoshi-500": FONTSHARE + "P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2",
  "satoshi-500-italic": FONTSHARE + "NID3I7RITWZSKXRCJGOCMP5NOADJK6IG/2HLHGD7OBTWCOHW64YXOE5KFXHU4KJHM/ZHME2QIRFR7UPJ47NLY27RCAFY44CKZJ.woff2",
  "satoshi-700": FONTSHARE + "LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2",
  "raveo-variable": "assets/JEdA86oNqHX1i1CLD92Q7jTxV8.woff2"
};

const all = process.argv.includes("--all");
const media = JSON.parse(await readFile("content/media.json", "utf8"));

const jobs = [
  // Pictures made for this site have no source: they are committed.
  ...Object.values(media).filter(m => m.source).map(m => ({ to: join("public", m.file), from: ORIGIN + m.source })),
  ...Object.entries(FONTS).map(([name, source]) => ({ to: `public/fonts/${name}.woff2`, from: ORIGIN + source }))
];

const exists = path => access(path).then(() => true, () => false);

async function download({ to, from }) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(from);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await mkdir(dirname(to), { recursive: true });
      await writeFile(to, Buffer.from(await res.arrayBuffer()));
      return;
    } catch (error) {
      if (attempt === RETRIES) throw new Error(`${from} -> ${to}: ${error.message}`);
      await new Promise(resolve => setTimeout(resolve, 500 * attempt));
    }
  }
}

const queue = [];
for (const job of jobs) if (all || !(await exists(job.to))) queue.push(job);

const total = queue.length;
const failed = [];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      await download(job).catch(error => failed.push(error.message));
    }
  })
);

console.log(`assets: ${total - failed.length} downloaded, ${jobs.length - total} already there`);
if (failed.length) {
  console.error(`assets: ${failed.length} failed\n  ${failed.join("\n  ")}`);
  process.exit(1);
}
