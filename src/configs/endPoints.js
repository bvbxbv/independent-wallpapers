import { appConfigs } from '#configs/app.js';

const isQueryEmpty = (q) => Object.keys(q).length === 0;

const toQueryString = (queryObj) => {
	if (!queryObj || Object.keys(queryObj).length === 0) return '';
	return new URLSearchParams(queryObj).toString();
};

function https(path, query = {}) {
	query.apiKey = appConfigs.apiKey;
	const qs = toQueryString(query);
	return `https://wallhaven.cc/api/v1/${path}${qs ? '?' + qs : ''}`;
}

function getExtension(url) {
	const extension = url.split('.').pop();
	return extension;
}

export const endPoints = {
	search: {
		url: (query = {}) => https('search', query),
		toObject: (response) => ({
			id: response.id,
			ext: getExtension(response.path),
			image: response.path,
		}),
	},
};
