// Renders fusions and sheets of faces with the app's own drawing code. Needs Node 24 or later and Playwright.
//   pnpm dlx --package=playwright node scripts/render-fusions.js <out folder> <picture> ...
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
// Playwright isn't a dependency of this project. The command above fetches it for one run. It uses its own Chromium
// if that is installed, otherwise Chrome or Edge.
import {existsSync, mkdirSync, rmSync, writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {delimiter, join, resolve} from "node:path";
import {createServer} from "vite";

const root = resolve(import.meta.dirname, "..");
const [out, ...pictures] = process.argv.slice(2);
if (!out || !pictures.length) {
	console.error("Usage: pnpm dlx --package=playwright node scripts/render-fusions.js <out folder> <picture> ...");
	console.error("Pictures: donors:<id>, faces-on:<id>, faces-of:<id>, self:<id>, approved, <id>:<id>[@x,y,w,h,zoom]");
	process.exit(1);
}

/** Finds Playwright in the project or, for `pnpm dlx` and `npx`, in the folders they add to the PATH. */
function loadPlaywright() {
	const binFolders = process.env.PATH.split(delimiter).filter((folder) =>
		/node_modules[\\/]\.bin[\\/]?$/.test(folder),
	);
	for (const folder of [root, ...binFolders.map((bin) => resolve(bin, "../.."))]) {
		try {
			return createRequire(join(folder, "package.json"))("playwright");
		} catch (error) {
			if (error.code !== "MODULE_NOT_FOUND") throw error;
		}
	}
	console.error("This script needs Playwright. Run it like this, which doesn't add it to the project:");
	console.error("  pnpm dlx --package=playwright node scripts/render-fusions.js " + process.argv.slice(2).join(" "));
	process.exit(1);
}

async function launchBrowser({chromium}) {
	if (existsSync(chromium.executablePath())) return chromium.launch();
	for (const channel of ["chrome", "msedge"]) {
		try {
			return await chromium.launch({channel});
		} catch {
			// Not installed, so try the next one.
		}
	}
	console.error("Found no browser. Install Playwright's with: pnpm dlx playwright install chromium");
	process.exit(1);
}

const playwright = loadPlaywright();
const browser = await launchBrowser(playwright);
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
	const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
	const page = await browser.newPage();
	page.on("console", (message) => message.type() === "error" && console.error(message.text()));
	await page.route(`${origin}/blank`, (route) => route.fulfill({contentType: "text/html", body: "<!doctype html>"}));
	// `self` draws a copy of the talent, named with a trailing "~", which has the same images.
	await page.route(/\/images\/talents\/[^/]+~\//, (route) =>
		route.continue({url: route.request().url().replace("~/", "/")}),
	);
	await page.goto(`${origin}/blank`);
	mkdirSync(out, {recursive: true});
	for (const picture of pictures) {
		const names = await page.evaluate(async (picture) => {
			const {render} = await import("/scripts/render-fusions-page.js");
			window.rendered = await render(picture);
			return Object.keys(window.rendered);
		}, picture);
		// One at a time, as the files of a sheet are large.
		for (const name of names) {
			const url = await page.evaluate((name) => window.rendered[name].toDataURL("image/png"), name);
			const path = join(out, name + ".png");
			writeFileSync(path, Buffer.from(url.split(",")[1], "base64"));
			console.log(path);
		}
	}
} catch (error) {
	// The rest of the message is a stack trace of the page.
	console.error(error.message.split("\n")[0].replace("page.evaluate: Error: ", ""));
	process.exitCode = 1;
} finally {
	await browser.close();
	await server.close();
	rmSync(cacheDir, {recursive: true, force: true});
}
