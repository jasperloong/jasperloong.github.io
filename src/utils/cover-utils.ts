import imageHost from "../data/image-host.json";

const preferredCovers = imageHost.images
	.filter((item) => item.source === "360buyimg" && item.url)
	.map((item) => item.url);

const coverPool =
	preferredCovers.length > 0
		? preferredCovers
		: imageHost.images.map((item) => item.url).filter(Boolean);

/**
 * Return the post's configured cover image, or deterministically pick one
 * from the image-host pool based on the post slug when none is specified.
 */
export function resolvePostCover(
	image: string | undefined,
	slug: string,
): string {
	if (image && image.trim() !== "") {
		return image;
	}
	if (coverPool.length === 0) {
		return "";
	}
	let hash = 0;
	for (let i = 0; i < slug.length; i++) {
		hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
	}
	return coverPool[hash % coverPool.length];
}
