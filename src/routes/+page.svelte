<script lang="ts">
	import Backdrop from "../components/Backdrop.svelte"
	import Snow from "../components/Snow.svelte"
	import Banner from "../components/Banner.svelte"
	import BirthdayClock from "../components/BirthdayClock.svelte"
	import Flag from "../components/Flag.svelte"
	import Button from "../components/Button.svelte"
	import DarkReaderWarning from "../components/DarkReaderWarning.svelte"
	import Pause from "../components/Pause.svelte"
	import Socials from "../components/Socials.svelte"
	import Volume from "../components/Volume.svelte"
	import Welcome from "../components/Welcome.svelte"
	import WelcomeHome from "../components/WelcomeHome.svelte"
	import { disappear, projects } from "$lib"
	import Projects from "../components/Projects.svelte"
	import ViewProject from "../components/ViewProject.svelte"
	import ProjectButton from "../components/ProjectButton.svelte"
	import HolidayLights from "../components/HolidayLights.svelte"

	let canContinue = $state(false)
	let interacted = $state(false)
	let projectState = $state({
		currentlyViewing: undefined,
		viewProjects: false,
	})

	let backgroundMusic = $state<HTMLAudioElement>()
	let musicState = $state({
		volume: 0.1,
		paused: false,
	})

	$effect(() => {
		async function resume() {
			document.body.onclick = null
			document.body.onkeydown = null
			interacted = true

			backgroundMusic.src = "/media/JamaalidayJingle.mp3"
			await backgroundMusic?.play()
		}

		if (backgroundMusic && canContinue) {
			document.body.onkeydown = resume
			document.body.onclick = resume
		}
	})
</script>

<svelte:window onfocus={() => (document.title = "wretched's home")} onblur={() => (document.title = "\u200E")} />

<audio bind:this={backgroundMusic} bind:paused={musicState.paused} bind:volume={musicState.volume} src=""></audio>
<Backdrop>
	<Snow />
	<HolidayLights />
	<!-- <Banner /> -->
	<DarkReaderWarning />
	{#if !interacted}
		<Welcome>
			<span out:disappear class="text-[3rem] sm:text-[4.5rem] short:text-[3rem] text-white font-sans h-24 leading-snug">wretcheds</span>

			<WelcomeHome bind:canContinue />
		</Welcome>
	{:else}
		{#if !projectState.viewProjects}
			<Socials>
				<Button onclick={() => window.open("/youtube")}>youtube</Button>
				<Button onclick={() => window.open("/x")}>x</Button>
				<Button onclick={() => window.open("/discord")}>discord</Button>
				<Button animate={true} onclick={() => (projectState.viewProjects = true)}>projects</Button>
			</Socials>
		{:else if !projectState.currentlyViewing}
			<Projects bind:viewProjects={projectState.viewProjects}>
				{#each Object.entries(projects) as [id, project]}
					<ProjectButton {project} bind:currentlyViewing={projectState.currentlyViewing} />
				{/each}
			</Projects>
		{:else}
			<ViewProject bind:currentlyViewing={projectState.currentlyViewing} />
		{/if}
		<!-- bottom stack: the clock, flag, volume and pause stay in one column, so they can't overlap at any screen size -->
		<div class="absolute inset-x-0 bottom-0 flex flex-col items-center pb-4 short:pb-2 pointer-events-none">
			<BirthdayClock />
			<Flag />
			<Volume bind:musicState />
			<Pause ref={backgroundMusic} bind:musicState />
		</div>
	{/if}
</Backdrop>