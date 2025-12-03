import yaml from 'js-yaml';
import fs from 'fs/promises';

/**
 * @type {function}
 * @returns {Promise<{queries: string[], minResolution: string, colors: string[], categories: number[], purity: number[]}>}
 * @description load filters from yamf config file
 */
export async function getFilters() {
	const fileContent = await fs.readFile('./queries.yaml', 'utf-8');
	const filters = yaml.load(fileContent);

	return {
		queries: filters.queries,
		minResolution: filters.minResolution,
		colors: filters.colors,
		categories: filters.categories,
		purity: filters.purity,
	};
}
