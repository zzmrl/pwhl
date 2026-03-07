import { getSpec } from '$lib/spec.server';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => {
	const spec = getSpec();
	return {
		tags: spec.tags,
		info: spec.info,
		servers: spec.servers
	};
};
