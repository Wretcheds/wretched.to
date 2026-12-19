<script lang="ts">
	import { onMount } from "svelte"

	onMount(() => {
		const script = document.createElement("script")

		script.src = "https://www.xmasclock.com/js/snowstorm.min.js"

		script.onload = () => {
			const snowStorm = (window as any).snowStorm

			snowStorm.targetElement = "snow"
			snowStorm.zIndex = 5
			snowStorm.start()
		}

		document.body.appendChild(script)

		return () => {
			(window as any).snowStorm?.stop()
			script.remove()
		}
	})
</script>

<div id="snow" class="fixed inset-0 pointer-events-none z-[5]" aria-hidden="true"></div>