import { error } from '@sveltejs/kit';
import { getSpec, getEndpointsForTag } from '$lib/spec.server';
import { buildSnippet, highlightSnippet } from '$lib/snippet.server';
import type { EndpointDoc } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const tagName = decodeURIComponent(params.tag);
	const spec = getSpec();

	const tagInfo = spec.tags.find((t) => t.name === tagName);
	if (!tagInfo) {
		error(404, `Tag "${tagName}" not found`);
	}

	const resolved = getEndpointsForTag(spec, tagName);

	const endpoints: EndpointDoc[] = await Promise.all(
		resolved.map(async (ep) => {
			const code = buildSnippet(ep);
			const snippet = await highlightSnippet(code);
			return { ...ep, snippet };
		})
	);

	return { tagInfo, endpoints };
};
