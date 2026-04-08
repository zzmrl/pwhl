<script lang="ts">
	import type { EndpointDoc, OASParameter } from '$lib/types';

	let { endpoint }: { endpoint: EndpointDoc } = $props();

	// Display path without the #fragment; show fragment as a badge
	const displayPath = $derived(
		endpoint.path.includes('#') ? endpoint.path.split('#')[0] : endpoint.path
	);
	const anchor = $derived(endpoint.path.includes('#') ? endpoint.path.split('#')[1] : null);

	// Separate fixed (const) params from user-configurable params
	const constParams = $derived(endpoint.params.filter((p) => p.schema?.const !== undefined));
	const visibleParams = $derived(endpoint.params.filter((p) => p.schema?.const === undefined));

	const methodBadge: Record<string, string> = {
		get: 'badge-success',
		post: 'badge-warning',
		put: 'badge-info',
		patch: 'badge-info',
		delete: 'badge-error'
	};

	const badgeClass = $derived(methodBadge[endpoint.method] ?? 'badge-ghost');

	function paramType(p: OASParameter): string {
		if (p.schema?.enum) return p.schema.enum.join(' | ');
		if (p.schema?.format) return `${p.schema.type} (${p.schema.format})`;
		return p.schema?.type ?? 'string';
	}
</script>

<div class="collapse collapse-arrow rounded-lg border border-base-300 bg-base-200">
	<input type="checkbox" />

	<!-- Title row -->
	<div class="collapse-title p-4">
		<div class="flex items-start gap-3">
			<span class="badge {badgeClass} badge-sm mt-0.5 shrink-0 font-mono font-bold">
				{endpoint.method.toUpperCase()}
			</span>
			<div class="min-w-0 flex-1">
				<div class="flex flex-wrap items-center gap-2">
					<code class="text-sm text-base-content/70">{displayPath}</code>
					{#if anchor}
						<span class="badge badge-outline badge-xs">#{anchor}</span>
					{/if}
				</div>
				<p class="mt-0.5 text-sm font-medium">{endpoint.operation.summary}</p>
				{#if endpoint.operation.description}
					<p class="mt-0.5 line-clamp-2 text-xs text-base-content/50">
						{endpoint.operation.description}
					</p>
				{/if}
			</div>
			{#if visibleParams.length > 0}
				<span class="badge badge-ghost badge-xs shrink-0">{visibleParams.length} params</span>
			{/if}
		</div>
	</div>

	<!-- Expanded content -->
	<div class="collapse-content px-4 pb-4">
		<!-- Override server -->
		{#if endpoint.operation.servers}
			<div class="mb-4">
				<p class="mb-0.5 text-xs uppercase tracking-wide text-base-content/40">Server</p>
				<code class="text-xs text-primary">{endpoint.operation.servers[0].url}</code>
				{#if endpoint.operation.servers[0].description}
					<span class="ml-2 text-xs text-base-content/40">
						— {endpoint.operation.servers[0].description}
					</span>
				{/if}
			</div>
		{/if}

		<!-- Fixed query params (view=, feed=, etc.) -->
		{#if constParams.length > 0}
			<div class="mb-4">
				<p class="mb-1.5 text-xs uppercase tracking-wide text-base-content/40">Fixed Parameters</p>
				<div class="flex flex-wrap gap-2">
					{#each constParams as p}
						<code class="rounded bg-base-300 px-2 py-0.5 text-xs">
							{p.name}=<span class="text-primary">"{p.schema?.const}"</span>
						</code>
					{/each}
				</div>
			</div>
		{/if}

		<!-- User-configurable parameters -->
		{#if visibleParams.length > 0}
			<div class="mb-6">
				<p class="mb-2 text-xs uppercase tracking-wide text-base-content/40">Parameters</p>
				<div class="overflow-x-auto">
					<table class="table table-xs">
						<thead>
							<tr>
								<th>Name</th>
								<th>In</th>
								<th>Required</th>
								<th>Type</th>
								<th>Description</th>
							</tr>
						</thead>
						<tbody>
							{#each visibleParams as p}
								<tr>
									<td><code class="text-xs">{p.name}</code></td>
									<td><span class="badge badge-ghost badge-xs">{p.in}</span></td>
									<td>
										{#if p.required}
											<span class="text-xs text-error">✓</span>
										{:else}
											<span class="text-xs text-base-content/30">—</span>
										{/if}
									</td>
									<td><code class="text-xs text-base-content/60">{paramType(p)}</code></td>
									<td class="max-w-xs text-xs text-base-content/50">
										{p.description ?? '—'}
										{#if p.example !== undefined}
											<span class="text-base-content/30">
												· e.g. <code>{p.example}</code>
											</span>
										{/if}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		{:else if constParams.length === 0}
			<p class="mb-6 text-xs italic text-base-content/40">No user-configurable parameters.</p>
		{/if}

		<!-- TypeScript usage snippet -->
		<div>
			<p class="mb-2 text-xs uppercase tracking-wide text-base-content/40">TypeScript</p>
			<div class="shiki-wrap overflow-hidden rounded-lg text-sm [&_pre]:overflow-x-auto [&_pre]:p-4">
				{@html endpoint.snippet}
			</div>
		</div>
	</div>
</div>
