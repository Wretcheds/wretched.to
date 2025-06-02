<script lang="ts">
	import { onMount } from "svelte"
	import { disappear } from "$lib"

	const SECOND = 1 * 1000
	const MINUTE = 60 * SECOND
	const HOUR = 60 * MINUTE
	const DAY = 24 * HOUR

	let days: number
	let hours: number
	let minutes: number
	let seconds: number
	let year: number = $state(new Date().getUTCFullYear())

	let duration = $state("")
	const pad = (n: number) => n.toString().padStart(2, "0")

	onMount(() => {
		const interval = setInterval(
			(function invoke() {
				const now = new Date()
				year = now.getUTCFullYear()

				let birthday = new Date(Date.UTC(year, 0, 1, 14, 0)) // Jan 1, 11:59 PM AEST = Jan 1, 13:59 UTC

				if (now >= birthday) {
					year++
					birthday = new Date(Date.UTC(year, 0, 1, 13, 59))
				}

				const timeUntilBirthday = birthday.valueOf() - now.valueOf()

				days = Math.floor(timeUntilBirthday / DAY)
				hours = Math.floor((timeUntilBirthday % DAY) / HOUR)
				minutes = Math.floor((timeUntilBirthday % HOUR) / MINUTE)
				seconds = Math.floor((timeUntilBirthday % MINUTE) / SECOND)

				duration = `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`

				return invoke
			})(),
			1000
		)

		return () => clearInterval(interval)
	})
</script>

<span
	in:disappear={{ duration_override: 1000, goal: 0.7 }}
	class="absolute left-1/2 bottom-24 opacity-70 -translate-x-1/2 -translate-y-1/2 text-white text-4xl font-['Open_Sans']"
>
	{year - 2007} in {duration}
</span>