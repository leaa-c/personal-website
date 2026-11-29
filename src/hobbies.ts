// Your hobbies, in the order they appear on the Hobbies page.
// To add a hobby: add an entry here and create a folder with the same
// `slug` in src/content/hobbies/ (e.g. src/content/hobbies/photography/).
export const HOBBIES = [
	{ slug: 'blog', name: 'Blog', emoji: '✍️', description: 'Thoughts, notes and things I’m learning.' },
	{ slug: 'cooking', name: 'Cooking', emoji: '🍳', description: 'Recipes I make and love.' },
	{ slug: 'songs', name: 'Songs', emoji: '🎵', description: 'Music I’m listening to and making.' },
] as const;

export type Hobby = (typeof HOBBIES)[number];
