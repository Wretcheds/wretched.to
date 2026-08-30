<script lang="ts">
	import { onMount } from "svelte"
	import { disappear } from "$lib"

	let time = $state("")

    function MinutesToDHM(minutes) {
        let seconds = minutes * 60;

        const days = Math.floor(seconds / 86400);
        seconds -= days * 86400;

        const hours = Math.floor(seconds / 3600);
        seconds -= hours * 3600;

        const minutesRemaining = Math.floor(seconds / 60);

        return `${String(days).padStart(2, "0")}d ${String(hours).padStart(2, "0")}h ${String(minutesRemaining).padStart(2, "0")}m`;
    };

	onMount(() => {
		const interval = setInterval(
			(function invoke() {
				fetch("https://i.wretched.to/numstats", {
					method: "GET"
				}).then(data => {
					if (data.status === 200) {
						data.json().then(response => {
							const totalMinutes = response.totalMinutes || 'N/A';

							time = `${MinutesToDHM(totalMinutes)} in New User Machine`

							return invoke
						});
					} else if (data.status === 503 || data.status === 502 || data.status === 501 || data.status === 500) {
						return;
					} else {
						return;
					};
				}).catch(error => {
					if (error.message === "Failed to fetch") {
						return;
					};
				});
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
	{time}
</span>