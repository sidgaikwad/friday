#!/bin/sh
# Puts the page's code and three.js into one small file, room.js. Needs bun, and three and lenis in node_modules.
cd "$(dirname "$0")/.." && bun build src/room.js --minify --target browser --outfile room.js && gzip -9 -c room.js | wc -c
