<script lang="ts">
	import { blink, deblink, type ProjectData } from "$lib"

	let { project = $bindable(), currentlyViewing = $bindable() }: { project: ProjectData; currentlyViewing?: ProjectData } = $props()

	let mouseOver = $state(false)

	let TextColour = "#FF3838";
	let BorderColour = "#38FF38";
	let BorderHoverColour = "#A0FFA0";
</script>

<button
	onmouseover={() => (mouseOver = true)}
	onfocus={() => (mouseOver = true)}
	onmouseleave={() => (mouseOver = false)}
	onfocusout={() => (mouseOver = false)}
	out:blink|global={{ dont_animate: !mouseOver }}
	in:deblink|global={{ delay: 700, duration: 500 }}
	onclick={() => (currentlyViewing = project)}
	style:--text-colour={TextColour}
	style:--border-colour={BorderColour}
	style:--border-hover-colour={BorderHoverColour}
	class="px-4 border-b text-white text-center h-12 hover:bg-[#22222240] bg-[#1113] transition-colors duration-150"
>
	{project.name}
</button>

<style>
	button {
		text-shadow: 0 0 5px var(--text-colour);
		border-bottom-color: var(--border-colour);
	}

	/* only on devices with a real mouse, so a tap on a phone doesn't leave the border stuck */
	@media (hover: hover) and (pointer: fine) {
		button:hover {
			border-bottom-color: var(--border-hover-colour);
		}
	}
</style>