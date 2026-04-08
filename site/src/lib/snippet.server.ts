import { createHighlighter } from 'shiki';
import type { Highlighter } from 'shiki';
import type { ResolvedEndpoint, OASParameter } from './types';

let highlighter: Highlighter | null = null;

async function getHighlighter(): Promise<Highlighter> {
	if (!highlighter) {
		highlighter = await createHighlighter({
			themes: ['github-dark'],
			langs: ['typescript']
		});
	}
	return highlighter;
}

function paramValue(p: OASParameter): string {
	if (p.schema?.const !== undefined) {
		const v = p.schema.const;
		return typeof v === 'string' ? `'${v}'` : String(v);
	}
	if (p.schema?.default !== undefined) {
		const v = p.schema.default;
		return typeof v === 'string' ? `'${v}'` : String(v);
	}
	if (p.example !== undefined) {
		const v = p.example;
		return typeof v === 'string' ? `'${v}'` : String(v);
	}
	if (p.schema?.enum) {
		return `'${p.schema.enum[0]}'`;
	}
	const t = p.schema?.type ?? 'string';
	return t === 'integer' || t === 'number' ? '0' : "''";
}

export function buildSnippet(endpoint: ResolvedEndpoint): string {
	const fn = endpoint.operation.operationId;

	const lines = endpoint.params.map((p) => {
		const val = paramValue(p);
		const comment =
			p.schema?.const !== undefined ? ' // fixed'
			: !p.required ? ' // optional'
			: '';
		return `    ${p.name}: ${val},${comment}`;
	});

	return [
		`import { ${fn} } from './out/generated';`,
		``,
		`const { data } = await ${fn}({`,
		`  query: {`,
		...lines,
		`  },`,
		`});`
	].join('\n');
}

export async function highlightSnippet(code: string): Promise<string> {
	const hl = await getHighlighter();
	return hl.codeToHtml(code, { lang: 'typescript', theme: 'github-dark' });
}
