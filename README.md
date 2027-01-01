# moonstar97.github.io

방탈출 기록과 공부한 내용을 정리하는 블로그입니다. [Astro](https://astro.build)로 만들고 GitHub Pages로 배포합니다.

## 시작하기

Node.js 22.23.4 이상이 필요합니다.

```bash
npm install
npm run dev
```

http://localhost:4321 에서 미리 볼 수 있습니다.

## 관리자 페이지

https://moonstar97.github.io/admin/ 에서 코드 없이 글을 씁니다. [Pages CMS](https://pagescms.org)를 쓰며 입력 항목은 `.pages.yml`에 있습니다. 저장소 쓰기 권한이 있는 깃허브 계정으로 로그인합니다. 깃허브 계정이 없는 작성자는 Pages CMS의 Collaborators에서 이메일로 초대할 수 있습니다.

## 명령어로 글 쓰기

```bash
npm run new escape "테마명" theme-name
npm run new life "글 제목" post-name
npm run new study "글 제목" post-name
```

차례로 방탈출, 일상/취미, 공부 글입니다. 방탈출은 일상/취미의 하위 분류로 표시됩니다.

마지막 값은 글 주소이며, 생략하면 제목으로 만듭니다. 새 글은 초안이므로 다 쓴 뒤 `draft: true` 줄을 지우고 `main`에 푸시하면 배포됩니다.

항목을 빠뜨리거나 점수 범위를 벗어나면 빌드가 실패하면서 어느 글의 어떤 항목인지 알려 줍니다.

## 자주 고치는 곳

| 바꿀 것 | 파일 |
|---|---|
| 블로그 이름, 메뉴, 일상/취미와 공부의 하위 분류, 세부 평점 항목 | `src/config.ts`, `.pages.yml` |
| 글에 적는 항목 | `src/content.config.ts`, `.pages.yml` |
| 색, 글꼴, 간격 | `src/styles/global.css` |
| 소개 글 | `src/pages/about.astro` |

## 공개 저장소에서 주의할 점

- 초안도 사이트에만 안 보일 뿐, 저장소에 올리면 누구나 볼 수 있습니다.
- 사진 원본에는 촬영 위치가 남아 있을 수 있으니 `/admin/`의 사진 줄이기를 거쳐 올리세요. 지운 사진도 저장소 기록에는 남습니다.
- 함께한 사람은 실명 대신 닉네임으로 적는 편이 안전합니다.

## 처음 배포할 때

저장소의 Settings → Pages → Source를 **GitHub Actions**로 바꿔야 합니다.
