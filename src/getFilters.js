import yaml from 'js-yaml';
import fs from 'fs/promises';
import { logger } from './logger.js';

/**
 * @returns {Promise<{queries: string[], minResolution: string, colors: string[], categories: number[], purity: number[]}>}
 * @description load filters from yamf config file
 */
export async function getFilters() {
	const fileContent = await fs.readFile('./queries.yaml', 'utf-8');

	/**
	 * @type {object}
	 */
	const filters = yaml.load(fileContent);

	const result = {
		queries: filters.queries,
		minResolution: filters.minResolution,
		colors: filters.colors,
		categories: filters.categories,
		purity: filters.purity,
	};

	logger.log('Loaded filters:', result);

	return result;
}
