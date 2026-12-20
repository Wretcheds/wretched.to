<script lang="ts">
	import { blink, deblink, explode, type ProjectData } from "$lib"

	let { currentlyViewing = $bindable() }: { currentlyViewing: ProjectData } = $props()

	let TextColour = "#FF3838";
	let BorderColour = "#38FF38";
</script>

<div
	out:explode|global
	in:deblink|global={{ delay: 700, duration: 500 }}
	style:--text-colour={TextColour}
	style:--border-colour={BorderColour}
	class="relative bg-black/50 p-6 sm:p-12 short:p-6 w-[calc(100vw-2rem)] sm:w-auto sm:min-w-96 sm:max-w-[70%] lg:max-w-[50%] max-h-[calc(100%-20rem)] short:max-h-[62%] overflow-y-auto -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 short:top-[42%] border-b"
>
	<div class="grid grid-cols-2 pb-4">
		<h1 class="text-white text-left">{currentlyViewing.name}</h1>
		<!-- this component will only render when currentlyViewing is NOT undefined, so we can just tell typescript to ignore this instead of making the property optional -->
		<button out:blink|global class="text-white text-right" onclick={() => (currentlyViewing = undefined as unknown as ProjectData)}>back</button>
	</div>

	<span class="text-white justify-normal">
	{@html currentlyViewing.description.replace(/\n/g, '<br>')}
	</span>
	{#if currentlyViewing.links && currentlyViewing.links.generic}
		<br />
		<br />
		<a class="text-white" target="_blank" href={currentlyViewing.links.generic}>link</a>
	{/if}
</div>

<style>
	div {
		border-bottom-color: var(--border-colour);
	}

	a,
	h1,
	button {
		text-shadow:
			0 0 5px var(--text-colour),
			0 0 5px var(--text-colour);
	}
</style>