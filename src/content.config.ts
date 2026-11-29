import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Set `draft: true` on any entry to hide it from the live site.
// Drafts still show when you run `npm run dev`, so you can preview them.

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			tags: z.array(z.string()).default([]),
			link: z.string().url().optional(), // live demo / website
			repo: z.string().url().optional(), // source code
			heroImage: z.optional(image()),
			draft: z.boolean().default(false),
		}),
});

const experience = defineCollection({
	loader: glob({ base: './src/content/experience', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		role: z.string(),
		organization: z.string(),
		location: z.string().optional(),
		start: z.coerce.date(),
		end: z.coerce.date().optional(), // leave out for "Present"
		link: z.string().url().optional(),
		draft: z.boolean().default(false),
	}),
});

// Each folder in src/content/hobbies/ is one hobby (blog, cooking, songs, ...).
// List the hobbies and their order in src/hobbies.ts.
const hobbies = defineCollection({
	loader: glob({ base: './src/content/hobbies', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			link: z.string().url().optional(), // e.g. a Spotify/YouTube link for a song
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects, experience, hobbies };
