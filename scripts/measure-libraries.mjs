import { build, version as esbuildVersion } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

// Measure only the package imports actually used by each lab, retaining every imported API.
const entries = [
  { id: "anime", name: "Anime.js", package: "animejs", file: "components/labs/anime-lab.tsx", files: ["components/labs/anime-lab.tsx", "components/type/jamo.tsx"], url: "https://animejs.com/documentation/", summary: "가벼운 요소 제어와 정교한 순차 애니메이션", color: "#b88b51" },
  { id: "motion", name: "Motion", package: "motion", file: "components/labs/motion-lab.tsx", url: "https://motion.dev/docs/react", summary: "React 상태와 이어지는 제스처·레이아웃", color: "#8274b1" },
  { id: "gsap", name: "GSAP", package: "gsap", file: "components/labs/gsap-lab.tsx", files: ["components/labs/gsap-lab.tsx", "components/remix/bento.tsx"], url: "https://gsap.com/docs/v3/", summary: "타임라인 연출과 스크롤 기반 스토리텔링", color: "#648951" },
];
const results = [];
for (const entry of entries) {
  const source = (await Promise.all((entry.files ?? [entry.file]).map(file => readFile(file, "utf8")))).join("\n");
  const imports = [...source.matchAll(/import\s*\{([^}]+)\}\s*from\s*["'](animejs|motion\/react|gsap(?:\/(?:ScrollTrigger|Flip))?)["'];/g)];
  if (!imports.length) throw new Error(`No measured imports: ${entry.file}`);
  const modules = new Map();
  for (const match of imports) {
    const names = modules.get(match[2]) ?? new Set();
    match[1].split(",").map(name => name.trim()).forEach(name => names.add(name));
    modules.set(match[2], names);
  }
  const contents = [...modules].map(([module, names]) => `export { ${[...names].join(", ")} } from "${module}";`).join("\n");
  const result = await build({ stdin: { contents, resolveDir: process.cwd(), loader: "js" }, bundle: true, minify: true, treeShaking: true, write: false, format: "esm", platform: "browser", target: "es2020", external: ["react", "react-dom", "react/jsx-runtime"], define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none" });
  const bytes = result.outputFiles[0].contents;
  const pkg = JSON.parse(await readFile(`node_modules/${entry.package}/package.json`, "utf8"));
  results.push({ ...entry, version: pkg.version, imports: [...modules].map(([module, names]) => `${module}: ${[...names].join(", ")}`), minifiedBytes: bytes.length, gzipBytes: gzipSync(bytes, { level: 9 }).length });
}
const report = { measuredAt: new Date().toISOString(), esbuildVersion, nodeVersion: process.version, method: "실제 데모의 패키지 import 합집합(GSAP Flip·Anime.js Timeline 포함)을 export하는 독립 entry별 esbuild bundle/minify/tree-shaking, browser ES2020 ESM, production, gzip level 9. React·React DOM 외부화. 1 KB=1,000 bytes. 앱·데모 코드·CSS·React 런타임 및 네트워크 비용 제외. 각 라이브러리의 API 범위가 다르므로 성능이나 전체 앱 크기 순위가 아님.", libraries: results };
await writeFile("lib/library-sizes.json", `${JSON.stringify(report, null, 2)}\n`);
console.log(results.map(item => `${item.name} ${item.version}: ${(item.gzipBytes / 1000).toFixed(2)} KB gzip (${item.minifiedBytes} min bytes)`).join("\n"));
