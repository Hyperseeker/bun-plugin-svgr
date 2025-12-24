import { type Config, transform } from "@svgr/core";
import type { BunPlugin } from "bun";

function svgr(config: Config = {}): BunPlugin {
	return {
		name: "bun-plugin-svgr",
		setup(build) {
			build.onLoad({ filter: /\.svg$/ }, async ({ path }) => {
				const svg = await Bun.file(path).text();
				const contents = await transform(svg, {
					plugins: ["@svgr/plugin-jsx"],
					// * default to modern approach
					// * `automatic` does not global React imports, which works in React 17+ anyway
					jsxRuntime: "automatic",
					...config,
				});
				return { contents, loader: "jsx" };
			});
		},
	};
}

export { svgr };
export default svgr() satisfies BunPlugin;
