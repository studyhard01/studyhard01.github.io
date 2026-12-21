# [studyhard01.log](https://studyhard01.github.io/blog/)

공부한 내용과 버그를 해결한 과정을 기록하는 한국어 개발 블로그입니다. [공부 기록](https://studyhard01.github.io/blog/#study) · [버그 수정](https://studyhard01.github.io/blog/#fix) · [태그](https://studyhard01.github.io/blog/tags/) · [RSS](https://studyhard01.github.io/blog/feed.xml)

## GitHub에서 새 글 쓰기

1. [공부 기록 양식](_templates/study.md?plain=1) 또는 [버그 수정 양식](_templates/fix.md?plain=1)을 열고 **Code**나 **Raw** 보기에서 첫 줄의 `---`부터 모두 복사합니다.
2. [새 글 쓰기](https://github.com/studyhard01/studyhard01.github.io/new/main/_posts)에서 `YYYY-MM-DD-짧은-영문-이름.md` 형식으로 파일 이름을 입력합니다. 예를 들어 `2026-12-21-git-status.md`를 만들면 글 주소는 `/blog/posts/git-status/`가 됩니다. 날짜가 달라도 영문 이름은 겹치지 않게 정합니다.
3. 복사한 양식을 붙이고 제목, 태그, 요약, 본문을 작성합니다. `categories`는 `["공부 기록"]` 또는 `["버그 수정"]` 중 하나를 유지합니다. 썸네일이 필요하면 `blog/assets/`에 이미지를 올리고 머리말에 `image: /blog/assets/파일명.png`를 추가합니다.
4. **Commit changes**로 `main`에 반영합니다. [Actions](https://github.com/studyhard01/studyhard01.github.io/actions)에서 배포가 완료되면 [최근 글](https://studyhard01.github.io/blog/)에 표시됩니다. 검색과 태그, 아카이브, RSS도 함께 갱신됩니다.

이 저장소는 공개되어 있습니다. 예제 코드와 오류 로그, 화면 캡처에서 토큰이나 개인정보를 지운 후 올립니다. `_templates`는 블로그에 발행되지 않지만 파일 자체는 GitHub에 공개됩니다.

## 사이트 구성

- [Minimal Mistakes 4.28.1](https://github.com/mmistakes/minimal-mistakes/tree/4.28.1)과 GitHub Pages의 기본 Jekyll 빌드를 사용합니다. [테마 라이선스](LICENSE-Minimal-Mistakes.txt)
- 이름과 소개는 `_config.yml`, 메뉴는 `_includes/masthead.html`, 스타일과 그림은 `blog/assets/`에서 관리합니다. 검색창은 돋보기 또는 `/` 키로 열 수 있습니다.
- [서비스 소개](https://studyhard01.github.io/), [개인정보처리방침](https://studyhard01.github.io/privacy.html), [이용 안내](https://studyhard01.github.io/terms.html)와 `site.css`는 기존 주소를 유지하는 정적 파일입니다. 이 파일들에는 Jekyll 머리말을 추가하지 않습니다.
