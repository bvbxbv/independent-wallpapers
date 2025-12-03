/**
 * Application configuration settings which loading from .env file
 */
export const appConfigs = {
	apiKey: process.env.API_KEY,
	saveDir: process.env.SAVE_DIRECTORY,
	debug: process.env.DEBUG_MODE === 'true',
};

console.log('App Configurations Loaded:', appConfigs);
