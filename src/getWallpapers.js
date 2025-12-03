import fs from 'fs/promises';
import { endPoints } from './configs/endPoints.js';

async function getQueries() {
	const fileContent = await fs.readFile('./queries.json', 'utf-8');
	return JSON.parse(fileContent);
}

export async function getWallpapers() {
	const queries = (await getQueries()).queries;
	const res = await fetch(
		endPoints.search.url({
			q: queries.join(' '),
		}),
	);
	const result = await res.json();
	return result;
}
