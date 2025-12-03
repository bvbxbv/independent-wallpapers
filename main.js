import 'dotenv/config';
import fs from 'fs';
import crypto from 'crypto';
import { setWallpaper } from 'wallpaper';
import { getWallpapers } from '#app/getWallpapers.js';
import { endPoints } from '#app/configs/endPoints.js';
import { pipeline } from 'stream';
import { promisify } from 'util';
import { appConfigs } from '#app/configs/appConfigs.js';
import { logger } from '#app/logger.js';

const streamPipeline = promisify(pipeline);

const pickRandom = (from) => {
	const index = Math.floor(Math.random() * from.length);
	return from[index];
};

const randomFilename = (ext) => {
	return crypto.randomBytes(16).toString('hex') + '.' + ext;
};

async function download(uri, filename) {
	const res = await fetch(uri);
	if (!res.ok) {
		logger.error('Failed to download file', { status: res.status, uri });
		throw new Error(`Error: ${res.status}`);
	}

	await streamPipeline(res.body, fs.createWriteStream(filename));
	logger.log('File downloaded', { filename });
}

const main = async () => {
	logger.log('Starting app...');

	const wallpapers = await getWallpapers();
	logger.log('Wallpapers fetched', { count: wallpapers.data.length });
	logger.log('Response:');
	console.dir(wallpapers, { depth: null, colors: true });

	if (wallpapers.data.length === 0) {
		logger.error('Nothing found with your query');
		return;
	}

	const random = endPoints.search.toObject(pickRandom(wallpapers.data));
	logger.log('Random wallpaper selected', { wallpaper: random });

	const filename = appConfigs.saveDir + '/' + randomFilename(random.ext);
	logger.log('Generated filename', { filename });

	logger.log('Downloading wallpaper...', { filename, url: random.image });
	await download(random.image, filename);
	logger.log('Wallpaper downloaded', { filename });

	logger.log('Setting wallpaper...', { filename });
	await setWallpaper(filename);
	logger.log('Wallpaper set successfully', { filename });

	logger.log('App finished');
};

main();
