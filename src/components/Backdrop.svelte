<script lang="ts">
	import { onMount } from 'svelte';
	let { children } = $props();
	let blur = '10px';
	let tint = 'rgba(0, 0, 0, 0.7)';

	const timeBackdrop = false;
	const backdrop = "https://media.discordapp.net/attachments/415799848319582208/1583899751764598884/best-time-to-see-northern-lights-in-kiruna-hero.png?ex=6b281118&is=6b26bf98&hm=a21451823d796725377e1d91763efc5dfe5484f01b79fe8990b2b252b250e84a&format=webp&quality=lossless";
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
			document.getElementById("backdrop").style.backgroundImage = `url("${backdrop}")`;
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