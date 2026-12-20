<script lang="ts">
	import "../app.css"
	let { children } = $props()
</script>

{@render children()}

<style>
	:global(body) {
		background: #000;
	}

	:global(*) {
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		cursor:
			url(/media/cursor.png) 16 16,
			auto !important;
	}
</style>