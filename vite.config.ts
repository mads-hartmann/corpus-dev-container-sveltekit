import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		// Allow requests proxied through Ona's exposed-port hosts
		// (<port>--<env-id>.<runner-domain>) to pass Vite's host check.
		allowedHosts: ['.flex.doptig.cloud']
	}
});
