---
title: "GitHub Actions 배포 오류와 러너의 Node.js 버전 확인"
short_title: "Actions 러너의 Node.js 버전"
categories: ["디버그"]
tags: [GitHub Actions, Node.js, Linux]
excerpt: "체크아웃 전에 배포가 중단됐다. 러너가 요구한 버전은 Node.js 24.22.1 이상이었고, 실제로 실행된 버전은 24.21.0이었다."
---

## 코드를 받기도 전에 배포가 멈췄다

GitHub Actions의 `deploy` 작업이 12초 만에 실패했다. 실패한 단계는 `Checkout code` 바로 앞의 `Verify patched runner Node before checkout`이었다.

![GitHub Actions가 러너의 Node.js 24.21.0을 감지해 최소 버전 24.22.1 검사에서 종료 코드 1로 멈춘 화면](/blog/assets/debug/runner-node-version.png)

```text
Runner Node 24.22.1 이상이 필요합니다. 기존 서비스는 유지합니다.
Runner Node: v24.21.0
Error: Process completed with exit code 1.
```

앞서 PHP 오류를 해결하면서 Node.js를 업데이트한 것으로 알고 있었다. 리눅스 서버에서 돌아가는 러너에도 그 변경이 반영됐을까?

## 러너가 쓰는 Node.js 확인

SSH로 리눅스 서버에 접속해 GitHub Actions 러너가 설치된 디렉터리로 이동했다. 셸에서 `node --version`만 실행하면 시스템 경로에 잡힌 다른 Node.js의 버전이 나올 수 있다. 그래서 러너에 포함된 실행 파일을 직접 확인했다.

```bash
./externals/node24/bin/node --version
```

```text
v24.21.0
```

배포 로그와 같은 값이었다. 이 배포 작업의 최소 요구 버전인 **24.22.1**보다 낮아서 체크아웃 단계로 넘어가지 못했다.

## 러너 업데이트

[GitHub Actions Runner v2.338.1](https://github.com/actions/runner/releases/tag/v2.338.1)의 [빌드 스크립트](https://github.com/actions/runner/blob/v2.338.1/src/Misc/externals.sh)에서 `NODE24_VERSION`은 `24.22.1`이다. 설치를 진행하기 위해 Linux x64용 압축 파일을 내려받았다.

```bash
curl -fL --connect-timeout 15 --max-time 600 \
  -o /tmp/actions-runner-2.338.1.tar.gz \
  https://github.com/actions/runner/releases/download/v2.338.1/actions-runner-linux-x64-2.338.1.tar.gz
```

## 설치 후 확인할 점

- 러너 디렉터리에서 `./externals/node24/bin/node --version`을 다시 실행해 24.22.1 이상인지 확인한다.
- 배포를 다시 실행해 버전 검사를 통과하고 `Checkout code`까지 진행되는지 확인한다.
- 이 환경에서는 파이프라인을 푸시하면 연동 토큰이 바뀐다. 관련 봇의 `.env`에도 새 값을 반영해야 한다.
