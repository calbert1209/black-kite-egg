import { readJsonFileSync, relativePath } from "./lib/file/index.js";

function dataFilePath(type) {
  return relativePath(import.meta.url, "./data", `2024-${type}-data.json`);
}

(function main() {
  const lunarData = readJsonFileSync(dataFilePath("lunar"));
  const tidalData = readJsonFileSync(dataFilePath("tidal"));

  console.log(tidalData);
})();
