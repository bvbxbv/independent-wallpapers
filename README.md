# Independent wallpapers

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-yellow?style=for-the-badge)
![Node.js](https://img.shields.io/badge/node-24.11.1-green?style=for-the-badge)
![pnpm](https://img.shields.io/badge/pnpm-vlatest-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-lightgrey?style=for-the-badge)

Tool for automatically fetching wallpapers from [wallhaven.cc](https://wallhaven.cc) and setting them as your desktop background.

## Installation

1. Clone repository

```bash
git clone https://github.com/bvbxbv/independent-wallpapers
```

2. Install dependencies

```bash
cd independent-wallpapers
pnpm install # or npm i
```

3. Create file `.env` in project directory with:

> `SAVE_DIRECTORY` path may be relative or absolute.

```env
API_KEY=<YOUR API KEY>
SAVE_DIRECTORY=./wallpapers/
DEBUG_MODE=false
```

> **NOTE:** Make sure the `SAVE_DIRECTORY` folder exists.

## Features

- you can specify what exactly wallpapers you need in `queries.yaml`
- automatically download image and set it as background

## Usage

### Manual

```bash
# Let's assume that you are already in the project directory
node main.js
```

### Automatic (with cron)

1. Creating and preparing script

```bash
# create script to run this app
touch indie-wallpapers.sh
chmod +x indie-wallpapers.sh
```

Put this inside the script:

```bash
#!/bin/bash
cd /path/to/independent-wallpapers/
node main.js
```

2. Cron

```bash
crontab -e
```

Example: run every 30 minutes

```bash
# it's means cron will run your script every 30 minutes
*/30 * * * * /path/to/script/indie-wallpapers.sh 2>&1
```

Example: run every 30 minutes (but with logs)

```bash
# make sure the DEBUG_MODE in .env is true
*/30 * * * * /path/to/directory/indie-wallpapers.sh >> /path/to/logs/log.txt 2>&1
```

### Don't like cron? Me too

If you don’t want to deal with cron at all (and i totally understand you)

```bash
#!/bin/bash
while true; do
    ./indie-wallpapers.sh
    sleep 60
done
```

## Compatibility

I think it's cross platform. You can test it

Tested with:

- Pop os 22.04
- node 24.11.1

## License

MIT — use it however you want.
