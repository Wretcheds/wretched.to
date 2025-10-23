<script lang="ts">
	import type { Snippet } from "svelte"
	import type { MouseEventHandler } from "svelte/elements"
	import { blink } from "$lib"
	let { animate = false, children, onclick }: { animate?: boolean; children: Snippet; onclick: MouseEventHandler<HTMLButtonElement> } = $props()
</script>

<button
	class="hover:bg-[#22222240] bg-[#1113] hover:border-b-[#ffcba0] text-white border-b border-solid border-[#ff8c38] p-[30px] font-[Verdana] no-underline transition-colors duration-500 w-52"
	{onclick}
	out:blink={{ dont_animate: !animate }}
>
	{@render children?.()}
</button>

<style>
	button {
		text-shadow:
			0 0 5px #ff8c38,
			0 0 5px #ff8c38;
	}
</style>

<!-- 3880ff  -->
 <!-- a0ccff -->