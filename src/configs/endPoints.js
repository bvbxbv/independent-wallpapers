import { logger } from '#app/logger.js';
import { appConfigs } from '#configs/appConfigs.js';

const toQueryString = (queryObj) => {
	if (!queryObj || Object.keys(queryObj).length === 0) {
		logger.log('No query parameters provided.');
		return '';
	}

	const qs = new URLSearchParams(queryObj).toString();
	logger.log('Generated Query String:', qs);
	return qs;
};

function https(path, query = {}) {
	query.apiKey = appConfigs.apiKey;
	const qs = toQueryString(query);
	const url = `https://wallhaven.cc/api/v1/${path}${qs ? '?' + qs : ''}`;
	logger.log('Generated URL:', url);
	return url;
}

const extension = (url) => url.split('.').pop();

/**
 * @type object<object>
 * @description API Endpoints
 */
export const endPoints = {
	/**
	 * @type object
	 * @description search endpoint.
	 */
	search: {
		/**
		 * @type function
		 * @param {object} query - Query parameters for the search.
		 * @returns {string} - Complete search URL.
		 * @description Generate search URL with query parameters.
		 */
		url: (query = {}) => https('search', query),

		/**
		 * @type function
		 * @param {object} response - json wallhaven api response.
		 * @returns {object} - transformed object
		 * @description transform api json response to object (i don't know why i did that, i am sorry)
		 */
		toObject: (response) => ({
			/**
			 * @type string
			 * @description wallpaper id
			 */
			id: response.id,

			/**
			 * @type string
			 * @description wallpaper file extension
			 */
			ext: extension(response.path),

			/**
			 * @type string
			 * @description wallpaper image url
			 */
			image: response.path,
		}),
	},
};
