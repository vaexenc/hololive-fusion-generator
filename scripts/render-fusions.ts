// Renders fusions and sheets of faces with the app's own drawing code. Needs Node 24 or later.
//   node scripts/render-fusions.ts <out folder> <picture> ...
//
// Pictures:
//   donors:niko                    Niko's body with Botan, Towa, Haato, Kiara, Aqua and Gura, each at 1000x1000
//                                  and all on one sheet with the original
//   faces-on:niko                  every other talent's features on Niko's face
//   faces-of:niko                  Niko's features on every other talent's face
//   self:niko                      Niko's own features and colors on Niko's clean portrait, next to the original.
//                                  The features have to land on the original ones.
//   approved                       the faces of the 14 approved talents
//   kiara:niko                     the fusion Kiara + Niko at 1000x1000
//   kiara:niko@370,140,260,170,4   a part of that fusion (x, y, width, height), enlarged 4 times
//
// The script uses Playwright's own Chromium if that is installed, otherwise Chrome or Edge.
import {existsSync, mkdirSync, rmSync, writeFileSync} from "node:fs";
import {join, resolve} from "node:path";
import {chromium, type Browser} from "playwright-core";
import {createServer} from "vite";

/** The part of render-fusions-page.ts that this script uses. Node has no types for canvases. */
interface PageScript {
	render(picture: string): Promise<Record<string, {toDataURL(type: string): string}>>;
}

const root = resolve(import.meta.dirname, "..");
const [out, ...pictures] = process.argv.slice(2);
if (!out || !pictures.length) {
	console.error("Usage: node scripts/render-fusions.ts <out folder> <picture> ...");
	console.error("Pictures: donors:<id>, faces-on:<id>, faces-of:<id>, self:<id>, approved, <id>:<id>[@x,y,w,h,zoom]");
	process.exit(1);
}

async function launchBrowser(): Promise<Browser> {
	if (existsSync(chromium.executablePath())) return chromium.launch();
	for (const channel of ["chrome", "msedge"]) {
		try {
			return await chromium.launch({channel});
		} catch {
			// Not installed, so try the next one.
		}
	}
	console.error("Found no browser. Install Playwright's with: pnpm exec playwright-core install chromium");
	process.exit(1);
}

const browser = await launchBrowser();
// An own cache folder keeps this server apart from a running `pnpm dev` and from other runs of this script.
const cacheDir = join(root, "node_modules", `.vite-render-${process.pid}`);
const server = await createServer({
	root,
	cacheDir,
	logLevel: "error",
	server: {port: 45400, host: "127.0.0.1", hmr: false, watch: null},
});
try {
	await server.listen();
	const {origin} = new URL(server.resolvedUrls!.local[0]);
	const page = await browser.newPage();
	page.on("console", (message) => message.type() === "error" && console.error(message.text()));
	await page.route(`${origin}/blank`, (route) => route.fulfill({contentType: "text/html", body: "<!doctype html>"}));
	await page.goto(`${origin}/blank`);
	mkdirSync(out, {recursive: true});
	for (const picture of pictures) {
		const rendered = await page.evaluateHandle(
			async ({script, picture}) => {
				const {render}: PageScript = await import(script);
				return render(picture);
			},
			{script: "/scripts/render-fusions-page.ts", picture},
		);
		// One at a time, as the files of a sheet are large.
		for (const name of await rendered.evaluate((canvases) => Object.keys(canvases))) {
			const url = await rendered.evaluate((canvases, name) => canvases[name].toDataURL("image/png"), name);
			const path = join(out, name + ".png");
			writeFileSync(path, Buffer.from(url.split(",")[1], "base64"));
			console.log(path);
		}
		await rendered.dispose();
	}
} catch (error) {
	if (!(error instanceof Error)) throw error;
	// The rest of the message is a stack trace of the page.
	console.error(error.message.split("\n")[0].replace("page.evaluateHandle: Error: ", ""));
	process.exitCode = 1;
} finally {
	await browser.close();
	await server.close();
	rmSync(cacheDir, {recursive: true, force: true});
}
