#!/bin/sh
set -eu

test -s out/en/index.html
test -s out/tr/index.html
test -s out/en/support/index.html
test "$(find out -name index.html | wc -l)" -ge 136
grep -q 'WAQT' out/en/index.html
grep -q 'cdn.haccoo.dev' out/en/index.html
! grep -rq 'src="/images/' out/

echo "export looks whole: $(find out -name index.html | wc -l | tr -d ' ') pages"
