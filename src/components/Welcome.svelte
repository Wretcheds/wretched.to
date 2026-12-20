<script lang="ts">
	import { explode } from "$lib"

	let { children } = $props()

	let BorderColour = "#38FF38";
</script>

<div style:border-bottom-color={BorderColour} out:explode class="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-max p-10 sm:p-[80px] short:p-10 absolute bg-black/50 border-b">
	{@render children?.()}
</div>