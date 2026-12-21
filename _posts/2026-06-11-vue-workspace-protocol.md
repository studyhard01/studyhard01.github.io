---
title: 'npm error Unsupported URL Type "workspace:": workspace:*'
short_title: "npm workspace:* 오류"
categories: ["디버그"]
tags: [Vue, npm, Docker]
excerpt: "Docker 빌드에서 빠진 package-lock.json과 Vue 3.5.36의 배포 오류가 겹쳐 npm install이 실패했다."
---

## 배포 중에 npm install이 멈췄다

개발 서버 배포가 51초 만에 실패했다. 프런트엔드 이미지를 만드는 도중 `npm install`에서 아래 오류가 났다.

```text
#16 [frontend build 4/6] RUN npm install

#16 4.772 npm error code EUNSUPPORTEDPROTOCOL

#16 4.772 npm error Unsupported URL Type "workspace:": workspace:*
```

처음에는 방금 올린 커밋부터 의심했다. 그런데 프로젝트에서 직접 적은 적도 없는 `workspace:*`가 어디서 들어왔을까?

## Docker가 실제로 복사한 파일

`frontend/Dockerfile`의 4번째 줄을 보면 `package.json`과 `package-lock.json`이 둘 다 복사될 것처럼 보인다.

```dockerfile
COPY package*.json ./
RUN npm install
```

그런데 `frontend/.dockerignore`의 6번째 줄에 `package-lock.json`이 있었다. Docker가 빌드에 사용할 파일을 모을 때 이미 잠금 파일을 제외한 것이다. 결국 위 명령은 `package.json`만 복사했다.

`package.json`에는 `"vue": "^3.4.0"`이 적혀 있었다. 버전을 고정해 줄 잠금 파일이 없으니 빌드 시점에 npm은 이 범위를 만족하는 **Vue 3.5.36**을 선택했다.

## Vue 버전별로 달라진 의존성

[npm 레지스트리의 3.5.35](https://registry.npmjs.org/vue/3.5.35)와 [3.5.36](https://registry.npmjs.org/vue/3.5.36)의 `dependencies`를 비교해 보니 차이가 뚜렷했다.

| 패키지 | Vue 3.5.35 | Vue 3.5.36 |
| --- | --- | --- |
| `@vue/shared` | `3.5.35` | `workspace:*` |
| `@vue/runtime-dom` | `3.5.35` | `workspace:*` |
| `@vue/compiler-dom` | `3.5.35` | `workspace:*` |
| `@vue/compiler-sfc` | `3.5.35` | `workspace:*` |
| `@vue/server-renderer` | `3.5.35` | `workspace:*` |

내부 패키지 다섯 개의 버전 자리에 전부 `workspace:*`가 남아 있었다. 빌드에 쓰던 npm 10.8.2가 이 값을 처리하지 못해 `EUNSUPPORTEDPROTOCOL`을 낸 것이다.

배포 시각도 맞아떨어졌다. 2026년 6월 11일 한국 시각 기준으로 정리하면 다음과 같다.

| 시각 | 일어난 일 |
| --- | --- |
| 12시 56분 09초 | Vue 3.5.36 공개 |
| 13시 14분 | 개발 브랜치에 커밋 |
| 13시 16분 | 개발 서버 배포 실패 기록 |
| 13시 39분 | 이후 배포를 시작한 것으로 추정되는 커밋 |
| 14시 15분 41초 | Vue 3.5.37 공개 |

## 다시 배포해 보니

Vue를 3.5.35로 고정해야 할지, 아니면 `.dockerignore`에서 잠금 파일을 빼야 할지 고민했다. 그러다 [Vue 공식 이슈의 마지막 답변](https://github.com/vuejs/core/issues/14952#issuecomment-4677482782)을 찾았다.

3.5.36은 일부 패키지만 배포된 상태였고, [3.5.37](https://registry.npmjs.org/vue/3.5.37)에서는 내부 의존성에 올바른 버전 번호가 들어갔다고 한다. 3.5.36이 잠금 파일에 기록됐다면 3.5.37로 올리고 잠금 파일도 갱신하라는 안내였다.

답변을 보고 다시 배포해 보니 이번에는 성공했다.

## 오늘의 교훈

수정부터 시작했다면 멀쩡한 코드까지 건드렸을 것 같다. 다음에 설치 단계에서 같은 오류가 나면 **빌드에 실제로 들어간 파일과 그때 설치된 패키지 버전**부터 확인해야겠다.
