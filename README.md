# [일단 해보는 개발 로그](https://studyhard01.github.io/blog/)

읽은 논문과 오류를 해결한 과정을 기록하는 한국어 개발 블로그입니다. [논문](https://studyhard01.github.io/blog/categories/#논문) · [디버그](https://studyhard01.github.io/blog/categories/#디버그) · [태그](https://studyhard01.github.io/blog/tags/) · [RSS](https://studyhard01.github.io/blog/feed.xml)

## GitHub에서 새 글 쓰기

1. [논문 양식](_templates/paper.md?plain=1) 또는 [디버그 양식](_templates/debug.md?plain=1)을 열고 **Code**나 **Raw** 보기에서 첫 줄의 `---`부터 모두 복사합니다.
2. [새 글 쓰기](https://github.com/studyhard01/studyhard01.github.io/new/main/_posts)에서 `YYYY-MM-DD-짧은-영문-이름.md` 형식으로 파일 이름을 입력합니다. 예를 들어 `2026-12-21-git-status.md`를 만들면 글 주소는 `/blog/posts/git-status/`가 됩니다. 날짜가 달라도 영문 이름은 겹치지 않게 정합니다.
3. 복사한 양식을 붙이고 제목, 태그, 요약, 본문을 작성합니다. `categories`는 `["논문"]` 또는 `["디버그"]` 중 하나를 유지합니다.
4. **Commit changes**로 `main`에 반영합니다. [Actions](https://github.com/studyhard01/studyhard01.github.io/actions)에서 배포가 완료되면 [최근 글](https://studyhard01.github.io/blog/)에 표시됩니다. 검색과 태그, 카테고리, RSS도 함께 갱신됩니다.

왼쪽 목록에는 카테고리마다 최근 글 3편이 자동으로 표시됩니다. 글 제목이 길면 파일 상단의 `title` 아래에 `short_title: "목록에 표시할 짧은 제목"`을 추가하세요. 생략하면 원래 제목을 사용합니다.

이 저장소는 공개되어 있습니다. 예제 코드와 오류 로그, 화면 캡처에서 토큰이나 개인정보를 지운 후 올립니다. `_templates`는 블로그에 발행되지 않지만 파일 자체는 GitHub에 공개됩니다.

## 사이트 구성

- [Minimal Mistakes 공식 GitHub Pages 스타터](https://github.com/mmistakes/mm-github-pages-starter/tree/dfed5db462e438daac700832237b907834906e7d)의 [홈](blog/index.html), 메뉴, 글 목록, 카테고리, 태그, 소개 페이지 구성에 한국어와 이 저장소의 경로를 적용했습니다. [공식 예시](https://mmistakes.github.io/mm-github-pages-starter/)
- [Minimal Mistakes 4.28.1](https://github.com/mmistakes/minimal-mistakes/tree/4.28.1)과 GitHub Pages의 기본 Jekyll 빌드를 사용합니다. [테마 라이선스](LICENSE-Minimal-Mistakes.txt)
- 이름과 프로필은 `_config.yml`, 메뉴는 `_data/navigation.yml`에서 관리합니다. 테마의 기본 스킨과 검색 기능을 사용합니다. `_includes/masthead.html`은 원본에서 홈 링크만 `/blog/`로 바꾼 파일입니다.
- [서비스 소개](https://studyhard01.github.io/), [개인정보처리방침](https://studyhard01.github.io/privacy.html), [이용 안내](https://studyhard01.github.io/terms.html)와 `site.css`는 기존 주소를 유지하는 정적 파일입니다. 이 파일들에는 Jekyll 머리말을 추가하지 않습니다.
