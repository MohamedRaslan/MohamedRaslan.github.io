#!/bin/bash
cd /downloads/portfolio
echo "=== rss.xml (head)"
head -c 700 dist/rss.xml
echo
echo "=== sitemap.xml (head)"
head -c 600 dist/sitemap.xml
echo
echo "=== og tags in index.html"
grep -o 'property="og:[a-z:]*" content="[^"]*"' dist/index.html | head -10
echo "=== twitter tags"
grep -o 'name="twitter:[a-z]*" content="[^"]*"' dist/index.html | head -5
echo "=== rss link"
grep -o 'application/rss+xml[^>]*' dist/index.html | head -2
echo "=== counts"
grep -c '<url>' dist/sitemap.xml
