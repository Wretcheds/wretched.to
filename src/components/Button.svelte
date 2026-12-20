<script lang="ts">
	import type { Snippet } from "svelte"
	import type { MouseEventHandler } from "svelte/elements"
	import { blink } from "$lib"
	let { animate = false, children, onclick }: { animate?: boolean; children: Snippet; onclick: MouseEventHandler<HTMLButtonElement> } = $props()

	let TextColour = "#FF3838";
	let BorderColour = "#38FF38";
	let BorderHoverColour = "#A0FFA0";
</script>

<button
	class="hover:bg-[#22222240] bg-[#1113] hover:border-b-[var(--border-hover-color)] text-white border-b border-solid border-[var(--border-color)] px-6 py-5 sm:p-[30px] short:py-4 font-[Verdana] no-underline transition-colors duration-150 w-60 sm:w-36 md:w-44 lg:w-52"
	style:--text-color={TextColour}
	style:--border-color={BorderColour}
	style:--border-hover-color={BorderHoverColour}
	{onclick}
	out:blink={{ dont_animate: !animate }}
>
	{@render children?.()}
</button>

<style>
	button {
		text-shadow:
			0 0 5px var(--text-color),
			0 0 5px var(--text-color);
	}
</style>