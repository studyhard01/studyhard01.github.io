---
title: "글 상세 페이지에서만 이미지가 404로 뜰 때"
categories: ["버그 수정"]
tags: [HTML, GitHub Pages, 디버깅]
excerpt: "같은 이미지가 목록에서는 보이고 본문에서는 깨진다면, 브라우저가 요청한 주소를 먼저 확인합니다."
image: /blog/assets/folder.svg
---

## 증상 재현하기

이미지 파일은 `/blog/assets/terminal.svg`에 있습니다. 글 목록과 글 본문에 똑같이 아래 코드를 넣으면 목록에서만 보입니다.

```html
<img src="assets/terminal.svg" alt="터미널 아이콘">
```

개발자 도구의 **네트워크(Network)** 탭을 열고 새로고침합니다. 실패한 이미지의 요청 주소에서 `assets` 앞에 어떤 경로가 붙었는지 확인합니다.

| 현재 페이지 | 브라우저가 요청하는 경로 |
| --- | --- |
| `/blog/` | `/blog/assets/terminal.svg` |
| `/blog/posts/image-path/` | `/blog/posts/image-path/assets/terminal.svg` |

## 원인과 수정

`assets/terminal.svg`는 상대 경로입니다. 별도의 `<base>` 설정이 없는 문서에서 브라우저는 현재 문서가 있는 디렉터리에 이 경로를 붙입니다. 글 목록과 상세 페이지의 깊이가 달라서 요청 주소도 달라집니다.

이 블로그처럼 이미지의 위치가 정해져 있다면 도메인 루트에서 시작하도록 앞에 `/blog/`를 붙입니다.

```html
<img src="/blog/assets/terminal.svg" alt="터미널 아이콘">
```

## 수정 확인하기

두 페이지에서 네트워크 탭의 캐시 사용을 끄고 각각 새로고침합니다. 두 요청 모두 [같은 이미지](/blog/assets/terminal.svg)를 가리키고 응답 코드가 `200`이면 됩니다. 경로가 맞는데도 `404`가 뜬다면 저장소의 파일 이름과 확장자까지 대소문자가 일치하는지 확인합니다.

경로를 바꾸기 전에는 콘솔에서 `new URL("assets/terminal.svg", document.baseURI).pathname`을 실행해 예상 요청 경로를 확인할 수도 있습니다.
