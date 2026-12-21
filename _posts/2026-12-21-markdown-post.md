---
title: "GitHub Pages에 마크다운으로 글 올리기"
categories: ["공부 기록"]
tags: [GitHub Pages, Jekyll, Markdown]
excerpt: "글 한 편을 예로 들어 파일 이름부터 카테고리, 태그, 발행 주소까지 살펴봅니다."
image: /blog/assets/note.svg
---

이 블로그의 글 한 편은 `_posts` 폴더 안의 마크다운 파일 하나입니다. 파일을 커밋하면 GitHub Pages가 Jekyll로 본문을 HTML로 바꾸고 글 목록과 태그 페이지를 다시 만듭니다.

## 파일 이름이 정하는 것

예를 들어 `_posts/2026-12-21-markdown-post.md`에서 앞의 날짜는 발행일이고 `markdown-post`는 글 주소의 일부입니다. 이 블로그에서는 `_config.yml`에 고유 주소 규칙을 `/blog/posts/:title/`로 정했습니다. 그래서 이 글의 주소는 [`/blog/posts/markdown-post/`](/blog/posts/markdown-post/)입니다.

제목을 나중에 바꿔도 파일 이름을 유지하면 링크가 그대로 남습니다. 날짜가 달라도 파일 이름의 뒷부분이 같으면 주소가 겹치므로, 글마다 서로 다른 이름을 붙입니다.

## 맨 위에 쓰는 글 정보

다음은 `2026-12-21-git-status.md`라는 글을 쓸 때의 예입니다. 첫 줄부터 두 번째 `---`까지가 Jekyll이 읽는 머리말입니다.

```markdown
---
title: "git status로 변경 파일 확인하기"
categories: ["공부 기록"]
tags: [Git, CLI]
excerpt: "커밋 전에 변경 파일 목록을 확인하는 방법을 정리합니다."
---

## 짧은 형식으로 보기

터미널에서 `git status --short`를 실행합니다.
```

`categories`에는 `"공부 기록"` 또는 `"버그 수정"`을 넣습니다. `tags`에는 여러 글을 가로질러 찾고 싶은 기술이나 주제를 적습니다. 예를 들어 공부 기록과 버그 수정에 모두 `Git` 태그를 붙이면 한곳에서 다시 볼 수 있습니다.

## 발행 확인하기

GitHub에서 `main`에 반영한 뒤 [Actions의 배포 기록](https://github.com/studyhard01/studyhard01.github.io/actions)에서 해당 커밋의 빌드와 배포가 끝났는지 확인합니다. 글이 보이지 않으면 파일 이름의 날짜와 확장자, 머리말의 들여쓰기부터 확인합니다.

[공부 기록 양식](https://github.com/studyhard01/studyhard01.github.io/blob/main/_templates/study.md)과 [버그 수정 양식](https://github.com/studyhard01/studyhard01.github.io/blob/main/_templates/fix.md)은 **Code** 또는 **Raw** 보기에서 머리말까지 복사할 수 있습니다.
