import fs from 'fs/promises';

export async function getFilters() {
	const fileContent = await fs.readFile('./queries.json', 'utf-8');
	const filters = JSON.parse(fileContent);

	return {
		queries: filters.queries,
		minResolution: filters.minResolution,
	};
}
