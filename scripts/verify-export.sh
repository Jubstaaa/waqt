#!/bin/sh
set -eu

test -s out/en/index.html
test -s out/tr/index.html
test -s out/en/support/index.html
test -s out/-/opengraph-image.png
test "$(find out -name index.html | wc -l)" -ge 136
grep -q 'WAQT' out/en/index.html
grep -q 'cdn.haccoo.dev' out/en/index.html
if grep -rq 'src="/images/' out/; then exit 1; fi

echo "export looks whole: $(find out -name index.html | wc -l | tr -d ' ') pages"
