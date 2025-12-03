import { endPoints } from './configs/endPoints.js';
import { getFilters } from './queryLoader.js';

/**
 * @async
 * @function getWallpapers
 * @returns {Promise<Object>} The JSON response from the wallheaven api
 * @throws {Error}
 *
 * @description fetches wallpapers from wallhaven api and return promise with json response
 */
export async function getWallpapers() {
	const filters = await getFilters();
	const res = await fetch(
		endPoints.search.url({
			q: filters.queries.join(' '),
			atleast: filters.minResolution,
			colors: filters.colors.join(','),
			categories: filters.categories,
			sorting: 'random',
			purity: filters.purity,
		}),
	);

	const result = await res.json();
	return result;
}
