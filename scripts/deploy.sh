#!/bin/sh
# dist/ 를 gh-pages 브랜치로 올린다. 이 브랜치에는 빌드 결과물만 있어 매번 새로 덮어쓴다.
set -eu
remote=$(git remote get-url origin)
cd dist
touch .nojekyll
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "deploy"
git push -q -f "$remote" gh-pages
rm -rf .git
