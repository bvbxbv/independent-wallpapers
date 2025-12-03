import { appConfigs } from './configs/appConfigs.js';

/**
 *
 * @param {string} message - message to log
 * @param {any} payload - data to log
 * @returns {undefined|string}
 */
function _log(message, payload) {
	if (!appConfigs.debug) {
		return;
	}
	const timestamp = new Date().toISOString();
	return `[${timestamp}] ${message} ${payload ? JSON.stringify(payload) : ''}`;
}

export const logger = {
	/**
	 *
	 * @param {string} message
	 * @param {any} payload
	 */
	log: (message, payload) => {
		console.log(_log(message, payload));
	},
	/**
	 *
	 * @param {string} message
	 * @param {any} payload
	 */
	warn: (message, payload) => {
		console.warn(_log(message, payload));
	},
	/**
	 *
	 * @param {string} message
	 * @param {any} payload
	 */
	error: (message, payload) => {
		console.error(_log(message, payload));
	},
};
