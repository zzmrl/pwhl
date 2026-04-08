export interface OASParameter {
	name: string;
	in: 'query' | 'path' | 'header' | 'cookie';
	required?: boolean;
	description?: string;
	schema?: {
		type?: string;
		const?: string | number;
		enum?: string[];
		format?: string;
		default?: string | number;
	};
	example?: string | number | boolean;
}

export interface OASRef {
	$ref: string;
}

export interface OASOperation {
	operationId: string;
	summary: string;
	description?: string;
	tags: string[];
	parameters?: (OASParameter | OASRef)[];
	servers?: Array<{ url: string; description?: string }>;
	responses?: Record<string, {
		description: string;
		content?: Record<string, unknown>;
	}>;
}

export interface OASTag {
	name: string;
	description: string;
}

export interface OASServer {
	url: string;
	description: string;
}

export interface OASSpec {
	info: {
		title: string;
		description: string;
		version: string;
		license?: { name: string };
	};
	servers: OASServer[];
	tags: OASTag[];
	paths: Record<string, Record<string, OASOperation>>;
	components?: {
		parameters?: Record<string, OASParameter>;
	};
}

export interface ResolvedEndpoint {
	path: string;
	method: string;
	operation: OASOperation;
	params: OASParameter[];
}

export interface EndpointDoc extends ResolvedEndpoint {
	snippet: string; // shiki-highlighted HTML
}
