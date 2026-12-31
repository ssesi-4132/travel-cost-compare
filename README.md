# 여행 경비 비교

다녀온 여행들의 경비를 1인 1일, 1인 1박 기준으로 나란히 비교하는 설치형 웹 페이지.

- `index.html`: 화면과 계산
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: 홈 화면 설치와 오프라인용
- `fonts/`: Paperlogy, Pretendard (SIL Open Font License)

여행 기록은 기기 브라우저에만 저장되고 이 저장소에 올라오지 않는다. 화면을 고쳐 올릴 때는 `sw.js`의 `CACHE` 번호를 올린다.
