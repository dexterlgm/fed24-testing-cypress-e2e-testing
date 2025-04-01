import { defineConfig } from "cypress";

export default defineConfig({
	e2e: {
		baseUrl: "https://mostly-mundane-movies.netlify.app/",
		setupNodeEvents(_on, _config) {
			// implement node event listeners here
		},
	},
});
