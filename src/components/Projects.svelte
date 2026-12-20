<script lang="ts">
	import { blink, deblink, explode } from "$lib"

	let { children, viewProjects = $bindable() } = $props()
	let mouseOver = $state(false)

	let TextColour = "#FF3838";
</script>

<div
	out:explode|global
	in:deblink|global={{ delay: 700, duration: 500 }}
	class="absolute p-8 w-[min(20rem,calc(100vw-2rem))] sm:w-max lg:h-96 left-1/2 top-1/2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 -translate-x-1/2 -translate-y-1/2 gap-4"
>
	{@render children?.()}

	<button
		class="text-white text-center col-span-full py-3 lg:py-0"
		onmouseover={() => (mouseOver = true)}
		onfocus={() => (mouseOver = true)}
		onmouseleave={() => (mouseOver = false)}
		onfocusout={() => (mouseOver = false)}
		out:blink|global={{ dont_animate: !mouseOver }}
		in:deblink|global={{ delay: 700, duration: 500 }}
		style:--text-colour={TextColour}
		onclick={() => (viewProjects = false)}>back</button
	>
</div>

<style>
	button {
		text-shadow:
			0 0 5px var(--text-colour),
			0 0 5px var(--text-colour);
	}
</style>
