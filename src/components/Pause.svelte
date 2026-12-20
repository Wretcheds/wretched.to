<script lang="ts">
	import { disappear } from "$lib"

	let { ref, musicState = $bindable() }: { ref: HTMLAudioElement; musicState: { volume: number; paused: boolean } } = $props()
</script>

<button
	in:disappear|global={{ goal: 0.5 }}
	onclick={() => (ref.paused ? ref.play() : ref.pause())}
	class="pointer-events-auto bg-transparent border-none px-4 font-['Press_Start_2P'] text-white opacity-50 h-6 text-xs"
>
	{#if musicState.paused}
		PAUSED
	{:else}
		PLAYING
	{/if}
</button>