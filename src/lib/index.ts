// place files you want to import through the `$lib` alias in this folder.

import { onMount } from 'svelte'
import { cubicInOut, linear } from 'svelte/easing'

export type ProjectData = {
	name: string
	description: string
	links: {
		generic: string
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

export function gethostname(): Promise<string> {
    return new Promise((resolve) => {
        if (typeof window !== 'undefined') {
            resolve(window.location.hostname);
        } else {
            resolve('');
        }
    });
}

export const projects = {
	"Innovation Archive": {
		name: "Innovation Archive",
		description: "In January of this year, I was reading over Innovation Security's group wall out of boredom and wished there were an easy way to scroll back to the beginning of the group wall history. I researched the Roblox groups documentation, and discovered that you can fetch group wall comments from oldest to newest, thus the Innovation Archive was born. As of the recent announcement of Roblox transitioning group walls to forums, I will be updating the archive regularly in case they decide not to transfer wall comments over to forums.",
		links: { generic: `https://innovationarchive.${gethostname()}` }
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
	"Innovation Archive": {
		path: "/innovationarchive",
		link: "https://mega.nz/file/Hhg0TYCA#xwaXe9sRJvY453z30tvzbe_A0yCdZpVX_wGxlec8Hkw"
	}
} as const satisfies Record<string, RedirectsData>