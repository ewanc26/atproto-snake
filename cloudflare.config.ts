import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'atproto-snake',
		compatibilityDate: '2026-12-30',
		compatibilityFlags: ['nodejs_compat']
	}
});
