# The Grimm Archive — GitHub Pages 홈페이지

현대적인 국제기관/아카이브 스타일의 TGA 세계관 소개 사이트입니다.
HTML/CSS/JavaScript만 사용하며 빌드 과정이나 별도 설치가 필요하지 않습니다.

## 파일 구성
- `index.html` : 페이지 내용과 캐릭터 정보
- `style.css` : 디자인과 반응형 레이아웃
- `script.js` : 인물 검색, 분류 필터, 프로필 팝업, 모바일 메뉴
- `assets/` : 캐릭터 이미지 폴더

## 캐릭터 이미지 넣기
`assets` 폴더에 아래 이름으로 이미지 파일을 넣으면 인물 카드와 팝업에 자동으로 표시됩니다.
- `director.jpg` — 국장
- `mikhail.jpg` — 미하일
- `sion.jpg` — 강시온
- `karen.jpg` — 카렌
- `stein.jpg` — 닥터 슈타인
- `geppetto.jpg` — 제페토
- `jekyll.jpg` — 닥터 지킬

PNG 파일을 사용하고 싶다면 `index.html`에서 해당 파일명 확장자를 `.png`로 바꿔주세요.
이미지를 넣지 않은 인물은 기본 플레이스홀더가 표시됩니다.

## GitHub Pages 배포 방법
1. https://github.com 에 로그인합니다.
2. 오른쪽 위 `+` → `New repository`를 선택합니다.
3. Repository name에 `tga-world` 등을 입력합니다.
4. `Public`을 선택하고 `Create repository`를 누릅니다.
5. `Add file` → `Upload files`를 누릅니다.
6. 압축을 푼 폴더 안의 `index.html`, `style.css`, `script.js`, `assets` 폴더를 업로드합니다. 폴더째 드래그해도 됩니다.
7. 아래쪽 `Commit changes`를 누릅니다.
8. 저장소의 `Settings` → 왼쪽 `Pages`로 이동합니다.
9. `Build and deployment`에서 Source를 `Deploy from a branch`로 선택합니다.
10. Branch는 `main`, 폴더는 `/(root)`로 선택하고 `Save`를 누릅니다.
11. 잠시 기다린 뒤 Pages 화면에 표시되는 주소로 접속합니다.

주소 형식은 보통 `https://깃허브아이디.github.io/tga-world/` 입니다.

## 수정하기
- 문구/인물 소개: `index.html`에서 해당 문장을 수정
- 색상/간격/폰트: `style.css`의 맨 위 `:root` 값과 관련 스타일 수정
- 인물 추가/삭제: `index.html`의 `person-grid` 안에 있는 `person-card` 블록 복사/수정
- 수정 후 GitHub에 같은 파일을 다시 업로드하면 사이트가 갱신됩니다.

## 공개 전 확인
GitHub Pages의 Public 사이트는 누구나 볼 수 있습니다. 비밀 설정, 스포일러, 개인 정보, 저작권이 있는 타인의 이미지는 공개하지 마세요. 이 사이트는 세계관 소개용 가상 기관 페이지입니다.
