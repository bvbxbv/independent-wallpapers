# Independent wallpapers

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

3. Create file .env in project directory with:

```env
API_KEY=<YOUR API KEY>
SAVE_DIRECTORY=./wallpapers/
DEBUG_MODE=false
```

> make sure the SAVE_DIRECTORY folder exists.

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

> If you use compiled binary just call the binary directly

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

## Compatibility

I think it's cross platform. You can test it

Tested with:

- Pop os 22.04
- node 24.11.1

## License

MIT — use it however you want.
