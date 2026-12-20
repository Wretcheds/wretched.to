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

				let birthday = new Date(Date.UTC(year, 0, 1, 14, 0))

				if (now >= birthday) {
					year++
					birthday = new Date(Date.UTC(year, 0, 1, 14, 0))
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
	class="mb-3.5 short:mb-1 opacity-70 whitespace-nowrap text-white text-2xl sm:text-4xl short:text-2xl font-['Open_Sans']"
>
	{year - 2007} in {duration}
</span>