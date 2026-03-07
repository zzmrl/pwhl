import { error } from '@sveltejs/kit';
import { getSpec, getEndpointsForTag } from '$lib/spec.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const tagName = decodeURIComponent(params.tag);
	const spec = getSpec();

	const tagInfo = spec.tags.find((t) => t.name === tagName);
	if (!tagInfo) {
		error(404, `Tag "${tagName}" not found`);
	}

	const endpoints = getEndpointsForTag(spec, tagName);

	return { tagInfo, endpoints };
};
