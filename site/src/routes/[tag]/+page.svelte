<script lang="ts">
	import type { PageData } from './$types';
	import EndpointCard from '$lib/components/EndpointCard.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.tagInfo.name} — PWHL API</title>
</svelte:head>

<div class="mx-auto max-w-4xl p-6">
	<div class="mb-6">
		<p class="font-mono text-xs uppercase tracking-widest text-base-content/40">Endpoints</p>
		<h1 class="mt-1 text-2xl font-bold">{data.tagInfo.name}</h1>
		<p class="mt-1 text-sm text-base-content/60">{data.tagInfo.description}</p>
	</div>

	<div class="space-y-3">
		{#each data.endpoints as endpoint (endpoint.operation.operationId)}
			<EndpointCard {endpoint} />
		{/each}
	</div>
</div>
