#!/bin/bash
BASE="https://mohamedraslan.github.io"
for p in "/" "/cv/" "/projects/" "/projects/pytest-qatouch/" "/blog/boundary-values-by-example/" "/lab/" "/rss.xml" "/sitemap.xml" "/assets/mr-logo.png" "/assets/icons/utasks.svg" "/assets/og-default.png"; do
  out=$(curl -s -o /dev/null -w '%{http_code} %{content_type} %{size_download}' "$BASE$p")
  echo "$p -> $out"
done
echo "== css bundle from _astro (proves .nojekyll)"
css=$(curl -s "$BASE/" | grep -o '/_astro/[^"]*\.css' | head -1)
echo "css path: $css"
curl -s -o /dev/null -w 'css -> %{http_code} %{content_type}\n' "$BASE$css"
echo "== title of inner page"
curl -s "$BASE/cv/" | grep -o '<title>[^<]*</title>'
