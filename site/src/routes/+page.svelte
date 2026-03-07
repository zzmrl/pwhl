<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Pull first line of description as subtitle
	const subtitle = $derived(data.info.description.split('\n').find((l: string) => l.trim()) ?? '');
</script>

<svelte:head>
	<title>{data.info.title}</title>
</svelte:head>

<div class="mx-auto max-w-5xl p-8">
	<!-- Hero -->
	<div class="mb-10">
		<h1 class="mb-2 text-3xl font-bold">{data.info.title}</h1>
		<p class="text-sm text-base-content/60">{subtitle}</p>
	</div>

	<!-- Servers -->
	<section class="mb-10">
		<h2 class="mb-3 text-lg font-semibold">Base URLs</h2>
		<div class="space-y-2">
			{#each data.servers as server}
				<div class="flex items-center gap-3 rounded-lg border border-base-300 bg-base-200 p-3">
					<span class="badge badge-outline badge-sm shrink-0">BASE</span>
					<div class="min-w-0">
						<p class="text-xs text-base-content/50">{server.description}</p>
						<code class="text-sm text-primary">{server.url}</code>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Tag grid -->
	<section>
		<h2 class="mb-3 text-lg font-semibold">Endpoint Groups</h2>
		<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
			{#each data.tags as tag}
				<a
					href="/{encodeURIComponent(tag.name)}"
					class="card border border-base-300 bg-base-200 transition-all hover:border-primary hover:shadow-md"
				>
					<div class="card-body p-4">
						<h3 class="text-sm font-semibold">{tag.name}</h3>
						<p class="mt-1 text-xs leading-relaxed text-base-content/50">{tag.description}</p>
					</div>
				</a>
			{/each}
		</div>
	</section>
</div>
