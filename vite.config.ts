import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, {reactCompilerPreset} from "@vitejs/plugin-react";
import fs from "node:fs";
import type {Plugin} from "vite";
import svgr from "vite-plugin-svgr";
import {configDefaults, defineConfig} from "vitest/config";

// Lists static/images/backgrounds/ at build time as `virtual:background-images`.
function backgroundImages(): Plugin {
	const id = "virtual:background-images";
	const resolvedId = "\0" + id;
	const dir = "static/images/backgrounds";
	const getNumber = (fileName: string) => Number(/^bg(\d+)\./.exec(fileName)?.[1]);
	return {
		name: "background-images",
		resolveId(source) {
			if (source === id) return resolvedId;
		},
		load(loadId) {
			if (loadId !== resolvedId) return;
			const fileNames = fs
				.readdirSync(dir)
				.filter((fileName) => /^bg\d+\.(jpg|png|webp)$/.test(fileName))
				.sort((a, b) => getNumber(a) - getNumber(b));
			return `export default ${JSON.stringify(fileNames)};`;
		},
		configureServer(server) {
			server.watcher.add(dir);
		},
	};
}

// Preloads the self-hosted fonts so `font-display: block` hides text only briefly.
function preloadFonts(): Plugin {
	return {
		name: "preload-fonts",
		apply: "build",
		transformIndexHtml: {
			order: "post",
			handler(_html, context) {
				if (!context.bundle) return;
				return Object.keys(context.bundle)
					.filter((fileName) => fileName.endsWith(".woff2"))
					.map((fileName) => ({
						tag: "link",
						attrs: {
							rel: "preload",
							href: "/" + fileName,
							as: "font",
							type: "font/woff2",
							crossorigin: "",
						},
						injectTo: "head",
					}));
			},
		},
	};
}

export default defineConfig({
	publicDir: "static",
	// Icons become React components inside the shared pnpm store, where React can only be found from the project.
	resolve: {dedupe: ["react"]},
	server: {
		port: 45346,
		host: true,
		// Added to Vite's defaults (.git, node_modules, dist). `_ignore/` alone has tens of thousands of files.
		watch: {ignored: ["**/_ignore/**", "**/.playwright-mcp/**", "**/coverage/**"]},
	},
	preview: {port: 45347},
	// `_ignore/` holds git worktrees with their own copies of the tests.
	test: {exclude: [...configDefaults.exclude, "_ignore/**"]},
	plugins: [
		react(),
		babel({presets: [reactCompilerPreset()]}),
		tailwindcss(),
		svgr(),
		backgroundImages(),
		preloadFonts(),
	],
});
