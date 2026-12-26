import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, {reactCompilerPreset} from "@vitejs/plugin-react";
import type {Plugin} from "vite";
import svgr from "vite-plugin-svgr";
import {configDefaults, defineConfig} from "vitest/config";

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
		// Added to Vite's defaults (.git, node_modules, dist).
		watch: {ignored: ["**/_ignore/**", "**/.playwright-mcp/**", "**/coverage/**"]},
	},
	preview: {port: 45347},
	test: {exclude: [...configDefaults.exclude, "_ignore/**"]},
	plugins: [react(), babel({presets: [reactCompilerPreset()]}), tailwindcss(), svgr(), preloadFonts()],
});
