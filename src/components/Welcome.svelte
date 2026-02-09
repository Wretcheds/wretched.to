<script lang="ts">
	import { explode } from "$lib"

	let { children } = $props()
</script>

<div out:explode class="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 p-[100px] absolute bg-black/50 border-b border-[#3880ff]">
	{@render children?.()}
</div>