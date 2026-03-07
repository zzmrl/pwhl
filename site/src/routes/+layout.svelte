<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	const currentTag = $derived(decodeURIComponent((page.params as { tag?: string }).tag ?? ''));
</script>

<div class="flex h-screen overflow-hidden bg-base-100">
	<!-- Sidebar -->
	<aside class="flex w-60 shrink-0 flex-col overflow-hidden border-r border-base-300 bg-base-200">
		<!-- Header -->
		<div class="shrink-0 border-b border-base-300 p-4">
			<a href="/" class="block">
				<p class="font-mono text-xs uppercase tracking-widest text-primary">PWHL</p>
				<h1 class="mt-0.5 text-base font-bold leading-tight">API Reference</h1>
				<p class="mt-0.5 text-xs text-base-content/50">
					v{data.info.version} · Unofficial
				</p>
			</a>
		</div>

		<!-- Tag nav -->
		<nav class="flex-1 overflow-y-auto p-2">
			<ul class="menu menu-sm gap-0.5">
				{#each data.tags as tag (tag.name)}
					<li>
						<a
							href="/{encodeURIComponent(tag.name)}"
							class:active={currentTag === tag.name}
						>
							{tag.name}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</aside>

	<!-- Main content -->
	<main class="flex-1 overflow-y-auto">
		{@render children()}
	</main>
</div>
