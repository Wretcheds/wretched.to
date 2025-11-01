<script lang="ts">
	import type { Snippet } from "svelte"
	import type { MouseEventHandler } from "svelte/elements"
	import { blink } from "$lib"
	let { animate = false, children, onclick }: { animate?: boolean; children: Snippet; onclick: MouseEventHandler<HTMLButtonElement> } = $props()
</script>

<button
	class="hover:bg-[#22222240] bg-[#1113] hover:border-b-[#a0ccff] text-white border-b border-solid border-[#3880ff] p-[30px] font-[Verdana] no-underline transition-colors duration-500 w-52"
	{onclick}
	out:blink={{ dont_animate: !animate }}
>
	{@render children?.()}
</button>

<style>
	button {
		text-shadow:
			0 0 5px #3880ff,
			0 0 5px #3880ff;
	}
</style>

<!-- 3880ff  -->
 <!-- a0ccff -->