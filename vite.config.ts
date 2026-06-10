import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Allow the host(s) Ona forwards traffic through. The runner domain differs
// per environment, so it is supplied at runtime via VITE_ALLOWED_HOSTS.
const allowedHosts = process.env.VITE_ALLOWED_HOSTS?.split(',').filter(Boolean);

export default defineConfig({
	plugins: [sveltekit()],
	server: allowedHosts ? { allowedHosts } : {}
});
