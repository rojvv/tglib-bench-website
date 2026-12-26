import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { render } from "preact-render-to-string";
import html from "./html.tsx";
import { results } from "./results.ts";

const output = new URL("./dist/", import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL("./static/", import.meta.url), output, { recursive: true });
await writeFile(new URL("index.html", output), render(html));
await writeFile(new URL("results.json", output), JSON.stringify(results));
