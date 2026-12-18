<script lang="ts">
	import { disappear } from "$lib"

	let banner = '<a href="https://www.youtube.com/@Boofa76" target="_blank"><u>Subscribe to Boofa76 on YouTube today!</u></a>'
</script>

<div
	in:disappear={{ duration_override: 1000, goal: 1 }}
	class="fixed top-0 left-0 z-50 w-full py-3 px-24 text-center border-[#3880ff]/0 bg-black/50 border-b text-white"
>
	{@html banner}
</div>

<style>
	div :global(a) {
		text-shadow:
			0 0 5px #3880ff,
			0 0 5px #3880ff;
	}
</style>