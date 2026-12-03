# Julja Tools (juljatools.com)

한국어·영어·일본어 무료 웹 도구 사이트. 서버 없이 정적 파일만으로 동작한다.

## 폴더
- `dist/` : 호스팅에 그대로 올리는 완성본
- `src/assets/` : 디자인(style.css)과 도구별 스크립트
- `build.py` : 페이지 생성기
- `content/` : 언어별 문구 (도구마다 json 하나)
- `test.js` : 변환·사다리·팀 나누기 로직 검사 (`node test.js`)

## 도메인이 정해지면
    python3 build.py https://juljatools.com
주소가 들어가는 canonical, hreflang, sitemap.xml, robots.txt 가 새 도메인으로 다시 만들어진다.
사이트 이름은 build.py 의 BRAND 값이다.

## 내 컴퓨터에서 미리 보기
    cd dist && python3 -m http.server 8000
브라우저에서 http://localhost:8000 을 연다. (index.html 을 더블클릭하면 디자인이 깨진다.)

## 도구 추가 방법
1. `src/assets/새도구.js` 작성
2. build.py 의 TOOLS, body() 에 항목을 추가하고 content/새도구.json 작성
3. `python3 build.py 도메인` 실행
