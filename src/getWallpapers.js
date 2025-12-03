import { endPoints } from './configs/endPoints.js';
import { getFilters } from './queryLoader.js';

export async function getWallpapers() {
	const filters = await getFilters();
	const res = await fetch(
		endPoints.search.url({
			q: filters.queries.join(' '),
			atleast: filters.minResolution,
			colors: filters.colors.join(','),
			categories: filters.categories,
			purity: filters.purity,
		}),
	);

	const result = await res.json();
	return result;
}
