import {
	AUTO_MODE,
	type BLOG_STYLE,
	DARK_MODE,
	DEFAULT_STYLE,
	DEFAULT_THEME,
	LIGHT_MODE,
	STYLE_CACTUS,
	STYLE_KOHARU,
	STYLE_PAPER,
} from "@constants/constants.ts";
import { expressiveCodeConfig } from "@/config";
import type { LIGHT_DARK_MODE } from "@/types/config";

export function getDefaultHue(): number {
	const fallback = "250";
	const configCarrier = document.getElementById("config-carrier");
	return Number.parseInt(configCarrier?.dataset.hue || fallback, 10);
}

export function getHue(): number {
	const stored = localStorage.getItem("hue");
	return stored ? Number.parseInt(stored, 10) : getDefaultHue();
}

export function setHue(hue: number): void {
	localStorage.setItem("hue", String(hue));
	const r = document.querySelector(":root") as HTMLElement;
	if (!r) {
		return;
	}
	r.style.setProperty("--hue", String(hue));
}

export function applyThemeToDocument(theme: LIGHT_DARK_MODE) {
	switch (theme) {
		case LIGHT_MODE:
			document.documentElement.classList.remove("dark");
			break;
		case DARK_MODE:
			document.documentElement.classList.add("dark");
			break;
		case AUTO_MODE:
			if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
				document.documentElement.classList.add("dark");
			} else {
				document.documentElement.classList.remove("dark");
			}
			break;
	}

	// Set the theme for Expressive Code
	document.documentElement.setAttribute(
		"data-theme",
		expressiveCodeConfig.theme,
	);
}

export function setTheme(theme: LIGHT_DARK_MODE): void {
	localStorage.setItem("theme", theme);
	applyThemeToDocument(theme);
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	return (localStorage.getItem("theme") as LIGHT_DARK_MODE) || DEFAULT_THEME;
}

const VALID_STYLES: BLOG_STYLE[] = [STYLE_KOHARU, STYLE_PAPER, STYLE_CACTUS];

export function applyStyleToDocument(style: BLOG_STYLE): void {
	document.documentElement.setAttribute("data-style", style);
}

export function setStyle(style: BLOG_STYLE): void {
	localStorage.setItem("blog-style", style);
	applyStyleToDocument(style);
}

export function getStoredStyle(): BLOG_STYLE {
	const stored = localStorage.getItem("blog-style") as BLOG_STYLE | null;
	if (stored && VALID_STYLES.includes(stored)) {
		return stored;
	}
	return DEFAULT_STYLE;
}
