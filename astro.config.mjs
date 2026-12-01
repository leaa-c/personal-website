// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Hosted on Vercel. When you add a custom domain, change site to it.
	site: 'https://personal-website-plum-eta-82.vercel.app',
	base: '/',
	// The blog moved under Hobbies; keep the old address working.
	redirects: { '/blog': '/hobbies/blog/', '/blog/hello-world': '/hobbies/blog/hello-world/' },
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			// Display font for your name and page titles.
			provider: fontProviders.google(),
			name: 'Fraunces',
			cssVariable: '--font-display',
			weights: [700, 900],
			styles: ['normal'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
