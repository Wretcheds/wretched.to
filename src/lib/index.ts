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
		description: "The Innovation Archive is a simple search engine website, hosting an archive of the complete histories of the Innovation Inc, Innovation Security and Innovation Security Elite group walls dating to July 2025.",
		links: { generic: "https://innovationarchive.org" }
	},
	"this website": {
		name: "this website",
		description: "What you are currently viewing is an SvelteKit recreation of a website I saw back in around 2021 and thought was really cool.",
		links: { generic: "https://github.com/Wretcheds/wretched.to" }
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