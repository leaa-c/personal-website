// Prefix a site-relative path with the configured base path.
// Lets the site work both at leaa-c.github.io/personal-website and,
// later, at the root of a custom domain (set base to '/' then).
export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
