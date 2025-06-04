<script lang="ts">
	let { children } = $props();
	let blur = '10px';
	let tint = 'rgba(0, 0, 0, 0.8)';
</script>

<div class="fixed top-0 left-0 h-full w-full bg-[url('/media/starry_mountains.png')] bg-cover bg-center"></div>

<div
	class="fixed top-0 left-0 h-full w-full cursor-[url('/cursor.png')_16_16,_auto] animate-[appear_1s_forwards_1]"
	style="
		backdrop-filter: blur({blur});
		-webkit-backdrop-filter: blur({blur});
		background-color: {tint};
	"
>
	{@render children?.()}
</div>