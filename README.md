# kkujuns-ads

토스 광고를 받지 못했을 때 보여 주는 '내기한판' 대체 광고. https://limfull.github.io/kkujuns-ads/

- `/banner/` 배너 이미지 1장, `/rewarded/` 영상 1편을 접속할 때마다 무작위로 보여 준다.
- `/ads.json` 이 광고 목록이다. 알 키우기 앱은 페이지가 아니라 이 파일과 이미지·영상만 가져다 쓴다(앱인토스는 iframe 금지).

## 광고 바꾸기

1. 이미지는 `public/banners/` (1050×300), 영상은 `public/videos/` (720×1280 mp4)에 넣는다.
2. `public/ads.json` 에 추가한다. `until` 은 마지막 노출일(KST)이고, 없으면 계속 나온다.
3. `npm run deploy` 로 테스트·빌드·배포한다(결과물을 `gh-pages` 브랜치에 올린다). 앱을 다시 출시할 필요는 없다.
4. 바꾼 내용을 `main` 에도 커밋한다.

앱 스토어 배지나 설치를 권하는 문구는 넣지 않는다(앱인토스 금지 항목).

## 소재 다시 만들기

제작 파일은 이 맥의 `assets-src/` 에만 있다(로컬 경로가 들어 있어 git 에서 제외).

- 배너: `node assets-src/banners.mjs`
- 끝 화면: `assets-src/endcard.html` → `endcard.png`
- 영상: `assets-src/encode.sh <원본 폴더>`
