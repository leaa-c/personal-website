// Drafts show in local preview (`npm run dev`, or a build with SHOW_DRAFTS=true)
// but not on the live site.
export function isVisible(entry: { data: { draft?: boolean } }): boolean {
	return import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === 'true' || !entry.data.draft;
}

export function formatMonth(date: Date): string {
	return date.toLocaleDateString('en-us', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}
