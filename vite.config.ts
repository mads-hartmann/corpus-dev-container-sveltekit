import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		// Allow the dev server to be reached through Ona's forwarded-port host.
		// ALLOWED_HOSTS is set by the Ona automation that starts the server.
		allowedHosts: process.env.ALLOWED_HOSTS?.split(',').filter(Boolean) ?? []
	}
});
