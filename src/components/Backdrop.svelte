<script lang="ts">
	import { onMount } from 'svelte';
	let { children } = $props();
	let blur = '10px';
	let tint = 'rgba(0, 0, 0, 0.85)';

	const timeBackdrop = true;
	const backdrop = "black_space.png";
	const now = new Date();
	const hour = now.getHours();

	onMount(() => {
		if (timeBackdrop) {
			const now = new Date();
			const hour = now.getHours();

			if (hour >= 6 && hour < 10) {
				document.getElementById("backdrop").style.backgroundImage = "url('/media/1.png')";
			} else if (hour >= 10 && hour < 18) {
				document.getElementById("backdrop").style.backgroundImage = "url('/media/2.png')";
			} else if (hour >= 18 && hour < 20) {
				document.getElementById("backdrop").style.backgroundImage = "url('/media/3.png')";
			} else if (hour >= 20 || hour < 6) {
				document.getElementById("backdrop").style.backgroundImage = "url('/media/4.png')";
			};

			setInterval(function() {
				const now = new Date();
				const hour = now.getHours();

				if (hour >= 6 && hour < 10) {
					document.getElementById("backdrop").style.backgroundImage = "url('/media/1.png')";
				} else if (hour >= 10 && hour < 18) {
					document.getElementById("backdrop").style.backgroundImage = "url('/media/2.png')";
				} else if (hour >= 18 && hour < 20) {
					document.getElementById("backdrop").style.backgroundImage = "url('/media/3.png')";
				} else if (hour >= 20 || hour < 6) {
					document.getElementById("backdrop").style.backgroundImage = "url('/media/4.png')";
				};
			}, 1000);
		} else {
			document.getElementById("backdrop").style.backgroundImage = "url('/media/" + backdrop + "')";
		};
	});
</script>

<div id="backdrop" class="fixed top-0 left-0 h-full w-full bg-[url('')] bg-cover bg-center"></div>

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