/* This is a script to create a new post markdown file with front-matter */

import fs from "node:fs";
import path from "node:path";

function getDate() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, "0");
	const day = String(today.getDate()).padStart(2, "0");

	return `${year}-${month}-${day}`;
}

function getUsedCovers(postsDir) {
	const used = new Set();
	if (!fs.existsSync(postsDir)) return used;
	for (const entry of fs.readdirSync(postsDir)) {
		if (!/\.(md|mdx)$/i.test(entry)) continue;
		const text = fs.readFileSync(path.join(postsDir, entry), "utf-8");
		const match = text.match(/^image:\s*["']?([^"'\r\n]+)["']?/m);
		if (match?.[1]) {
			used.add(match[1].trim());
		}
	}
	return used;
}

function pickRandomCover(postsDir) {
	const hostPath = path.resolve("src/data/image-host.json");
	if (!fs.existsSync(hostPath)) return "";
	const data = JSON.parse(fs.readFileSync(hostPath, "utf-8"));
	const allImages = Array.isArray(data.images) ? data.images : [];
	const preferred = allImages
		.filter((item) => item.source === "360buyimg" && item.url)
		.map((item) => item.url);
	const pool =
		preferred.length > 0
			? preferred
			: allImages.map((item) => item.url).filter(Boolean);
	if (pool.length === 0) return "";

	const used = getUsedCovers(postsDir);
	const unused = pool.filter((url) => !used.has(url));
	const candidates = unused.length > 0 ? unused : pool;
	return candidates[Math.floor(Math.random() * candidates.length)];
}

const args = process.argv.slice(2);

if (args.length === 0) {
	console.error(`Error: No filename argument provided
Usage: npm run new-post -- <filename>`);
	process.exit(1);
}

let fileName = args[0];

const fileExtensionRegex = /\.(md|mdx)$/i;
if (!fileExtensionRegex.test(fileName)) {
	fileName += ".md";
}

const targetDir = "./src/content/posts/";
const fullPath = path.join(targetDir, fileName);

if (fs.existsSync(fullPath)) {
	console.error(`Error: File ${fullPath} already exists `);
	process.exit(1);
}

const dirPath = path.dirname(fullPath);
if (!fs.existsSync(dirPath)) {
	fs.mkdirSync(dirPath, { recursive: true });
}

const coverImage = pickRandomCover(targetDir);
const title = args[0].replace(fileExtensionRegex, "");

const content = `---
title: "${title}"
published: ${getDate()}
description: ""
image: "${coverImage}"
tags: []
category: ""
draft: false
lang: ""
---
`;

fs.writeFileSync(fullPath, content);

console.log(`Post ${fullPath} created`);
if (coverImage) {
	console.log(`Assigned cover: ${coverImage}`);
}
