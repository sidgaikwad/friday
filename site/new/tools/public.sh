#!/bin/sh
# What goes online, and nothing else: the pages, the pictures and the built files, copied to out/. The hosting runs this (vercel.json).
# It also writes the site's own address into the pages, which shared links need. By hand: sh tools/public.sh https://example.com
set -eu
cd "$(dirname "$0")/.."
home=${1:-${VERCEL_PROJECT_PRODUCTION_URL:+https://$VERCEL_PROJECT_PRODUCTION_URL}}
rm -rf out
mkdir out
cp -R index.html 404.html ./*.css js assets docs llms.txt llms-full.txt licences.txt out/
find out -name '.*' -type f -exec rm {} +
if [ -n "$home" ]; then
  find out -name '*.html' -exec sed -i.old "s#%HOME%#$home#g" {} +
  find out -name '*.old' -exec rm {} +
  { echo '<?xml version="1.0" encoding="UTF-8"?>'; echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    find out -name index.html | sort | sed -e 's#^out/##' -e 's#index.html$##' -e "s#.*#<url><loc>$home/&</loc></url>#"; echo '</urlset>'; } > out/sitemap.xml
  printf 'User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n' "$home" > out/robots.txt
fi
echo "out/ is ready: $(find out -type f | wc -l | tr -d ' ') files, $(du -sh out | cut -f1)"
