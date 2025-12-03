import { configs } from './src/configs.js';

const url = `https://wallhaven.cc/api/v1/search?apiKey=${configs.apiKey}`;
const res = await fetch(url);
const data = await res.json();
console.log(data);