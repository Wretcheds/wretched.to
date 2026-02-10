// place files you want to import through the `$lib` alias in this folder.

import { cubicInOut, linear } from 'svelte/easing'

export type ProjectData = {
	name: string
	description: string
	links?: {
		generic?: string
	}
}

export type RedirectsData = {
	path: string,
	link: string
}

export const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

export function explode(node: HTMLElement) {
	const existingTransform = getComputedStyle(node).transform.replace('none', '')

	return {
		delay: 500,
		duration: 100,
		easing: cubicInOut,
		css: (t: number, u: number) => `transform: ${existingTransform} scale(${1 + u * 5}, ${t}); opacity: ${t}`
	}
}

export function disappear(node: HTMLElement, params?: { duration_override?: number, goal?: number }) {
	return {
		delay: 0,
		duration: params?.duration_override || 500,
		easing: cubicInOut,
		css: (t: number) => `opacity: ${params?.goal ? params?.goal * t : t}`
	}
}

export function blink(node: HTMLElement, params?: { dont_animate?: boolean }) {
	return {
		delay: 0,
		duration: 500,
		easing: linear,
		css: (t: number) => {
			const blinkState = Math.sin(t * 40)
			return params?.dont_animate ? "" : `opacity: ${blinkState}; animate: unset`
		}
	}
}

export function deblink(node: HTMLElement, params: { delay: number, duration: number }) {
	const existingTransform = getComputedStyle(node).transform.replace('none', '')
	return {
		delay: params.delay,
		duration: params.duration,
		easing: cubicInOut,
		css: (t: number, u: number) => `transform: ${existingTransform} scale(1, ${t}); opacity: ${t}`
	}
}

export const projects = {
	"innovation archive": {
		name: "innovation archive",
		description: "In January 2025, I was browsing <a href='https://www.roblox.com/groups/901313/Innovation-Security' target='_blank'><u>Innovation Security's</u></a> group wall out of boredom and wished there were an easy way to scroll to the very beginning. After researching the documentation for Roblox groups, I discovered that you can fetch group wall comments from oldest to newest. Using this I decided to make a script to fetch all group wall comments in the group's history and dump them into a text file. I also thought it would be cool to allow people to be able to search through it themselves, thus the Innovation Archive was born.",
		links: { generic: "https://innovationarchive.io" }
	},
	"mc.wretched.to": {
		name: "mc.wretched.to",
		description: "From time to time I like to host Minecraft servers. mc.wretched.to is a small server hosted from my very own bedroom. It is available on both Java 1.15+ with the base version being 1.21.10 (later versions of Java are highly recommended), as well as Bedrock edition.",
		links: { generic: "https://mc.wretched.to" }
	}
} as const satisfies Record<string, ProjectData>

export const redirects = {
	"YouTube": {
		path: "/youtube",
		link: "https://www.youtube.com/channel/UCyJ1fpLNDy9Y6bC9hYOnjqg"
	},
	"X": {
		path: "/x",
		link: "https://x.com/IxWretched"
	},
	"Discord": {
		path: "/discord",
		link: "https://discord.gg/yqxuuS5HFa"
	}
} as const satisfies Record<string, RedirectsData>