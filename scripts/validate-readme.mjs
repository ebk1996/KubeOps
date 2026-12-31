import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const links = [...readme.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
const broken = [];
for (const link of links) {
  if (/^(https?:|mailto:|#)/i.test(link)) continue;
  const target = link.split("#", 1)[0].split("?", 1)[0] || ".";
  if (!fs.existsSync(path.resolve(root, target))) broken.push(link);
}
for (const heading of ["## What is included", "## Fleet integration", "## Security boundaries", "## Contribution standards"]) {
  if (!readme.includes(heading)) throw new Error("README missing section: " + heading);
}
if (broken.length) throw new Error("Broken README links: " + broken.join(", "));
console.log("KubeOps README sections and local links verified.");
