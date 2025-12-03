import 'dotenv/config';
import fs from 'fs';
import crypto from 'crypto';
import { setWallpaper } from 'wallpaper';
import { getWallpapers } from '#app/getWallpapers.js';
import { endPoints } from '#app/configs/endPoints.js';
import { pipeline } from 'stream';
import { promisify } from 'util';
import { appConfigs } from '#app/configs/app.js';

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
		throw new Error(`Error: ${res.status}`);
	}

	await streamPipeline(res.body, fs.createWriteStream(filename));
	console.log('done');
}

const main = async () => {
	const wallpapers = await getWallpapers();
	if (wallpapers.data.length === 0) {
		console.log('Nothing found with your query');
		return;
	}

	const random = endPoints.search.toObject(pickRandom(wallpapers.data));
	const filename = appConfigs.saveDir + '/' + randomFilename(random.ext);
	await download(random.image, filename);
	await setWallpaper(filename);
};

main();
