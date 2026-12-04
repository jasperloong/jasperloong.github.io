<script lang="ts">
import {
	type BLOG_STYLE,
	DEFAULT_STYLE,
	STYLE_CACTUS,
	STYLE_KOHARU,
	STYLE_PAPER,
} from "@constants/constants.ts";
import Icon from "@iconify/svelte";
import { getStoredStyle, setStyle } from "@utils/setting-utils.ts";
import { onMount } from "svelte";

let _props: Record<string, unknown> = $props();

const styles: { id: BLOG_STYLE; label: string; icon: string }[] = [
	{
		id: STYLE_KOHARU,
		label: "粉蓝萌系",
		icon: "material-symbols:favorite-outline-rounded",
	},
	{
		id: STYLE_PAPER,
		label: "极简阅读",
		icon: "material-symbols:article-outline-rounded",
	},
	{
		id: STYLE_CACTUS,
		label: "笔记轻风",
		icon: "material-symbols:terminal-rounded",
	},
];

let currentStyle: BLOG_STYLE = $state(DEFAULT_STYLE);

onMount(() => {
	currentStyle = getStoredStyle();
});

function selectStyle(style: BLOG_STYLE) {
	currentStyle = style;
	setStyle(style);
}

function cycleStyle() {
	const idx = styles.findIndex((s) => s.id === currentStyle);
	const next = styles[(idx + 1) % styles.length];
	selectStyle(next.id);
}

function showPanel() {
	const panel = document.querySelector("#style-switch-panel");
	panel?.classList.remove("float-panel-closed");
}

function hidePanel() {
	const panel = document.querySelector("#style-switch-panel");
	panel?.classList.add("float-panel-closed");
}
</script>

<div class="relative z-50" role="menu" tabindex="-1" onmouseleave={hidePanel}>
    <button
        aria-label="切换页面风格"
        role="menuitem"
        class="relative btn-plain scale-animation rounded-lg h-11 w-11 active:scale-90"
        id="style-switch"
        onclick={cycleStyle}
        onmouseenter={showPanel}
    >
        {#each styles as item}
            <div class="absolute" class:opacity-0={currentStyle !== item.id}>
                <Icon icon={item.icon} class="text-[1.25rem]"></Icon>
            </div>
        {/each}
    </button>

    <div id="style-switch-panel" class="hidden lg:block absolute transition float-panel-closed top-11 -right-2 pt-5">
        <div class="card-base float-panel p-2">
            {#each styles as item, i}
                <button
                    class="flex transition whitespace-nowrap items-center !justify-start w-full btn-plain scale-animation rounded-lg h-9 px-3 font-medium active:scale-95"
                    class:mb-0.5={i < styles.length - 1}
                    class:current-theme-btn={currentStyle === item.id}
                    onclick={() => selectStyle(item.id)}
                >
                    <Icon icon={item.icon} class="text-[1.25rem] mr-3"></Icon>
                    {item.label}
                </button>
            {/each}
        </div>
    </div>
</div>
