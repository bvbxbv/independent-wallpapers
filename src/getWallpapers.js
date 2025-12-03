import { endPoints } from './configs/endPoints.js';

export async function getWallpapers() {
	const res = await fetch(endPoints.search.url());
	return await res.json();
}
