<script lang="ts">
	import { explode } from "$lib"

	let { children } = $props()

	let BorderColour = "#38FF38";
</script>

<div style:border-bottom-color={BorderColour} out:explode class="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 p-[80px] absolute bg-black/50 border-b">
	{@render children?.()}
</div>