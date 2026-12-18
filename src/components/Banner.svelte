<script lang="ts">
	import { disappear } from "$lib"

	let content = `<a href="https://www.youtube.com/@Boofa76" target="_blank"><u>Subscribe to Boofa76 on YouTube today!</u></a>`;
</script>

<div
	in:disappear={{ duration_override: 1000, goal: 1 }}
	class="fixed top-0 left-0 z-50 w-full py-3 px-24 text-center backdrop-blur-md bg-sky-500/20 text-slate-50"
>
	{@html content}
</div>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap");

	div {
		font-family: "Inter", sans-serif;
		font-size: 16px;
		font-weight: 400;
		line-height: 24px;
	}
</style>