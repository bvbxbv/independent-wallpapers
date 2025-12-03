import { appConfigs } from '#configs/app.js';

const isQueryEmpty = (q) => Object.keys(q).length === 0;

const toQueryString = (queryObj) => {
	if (isQueryEmpty(queryObj)) {
		return '';
	}

	return '?' + new URLSearchParams(queryObj).toString();
};

function https(url) {
	return `https://wallhaven.cc/api/v1/${url}?apiKey=${appConfigs.apiKey}`;
}

function getExtension(url) {
	const extension = url.split('.').pop();
	return extension;
}

export const endPoints = {
	search: {
		url: (query = {}) => {
			return https(`search${toQueryString(query)}`);
		},
		toObject: (response) => {
			return {
				id: response.id,
				ext: getExtension(response.path),
				image: response.path,
			};
		},
	},
};
