# Task #166 Stage 1 — rhwp v0.9.3과 제품 버전 0.1.6

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

동기화 후보의 출처와 Studio 호환성을 확인하고 비게시 릴리스 소스를 준비한다.

## 산출물

| 파일 | 변경 요약 |
|---|---|
| [#165](https://github.com/postmelee/alhangeul-tauri/pull/165)의 18개 경로 | v0.9.3, d29161a12171a8dab4982089752b25414fd2bd4f. 후보 c0efee62와 병합본 4593b5a4의 트리 일치 |
| 루트·desktop package.json, desktop Cargo.toml·Cargo.lock·tauri.conf.json | 0.1.5 → 0.1.6 |
| tests/release-metadata.test.mjs | 현재 제품과 CLI 출력의 기대 버전 두 곳 갱신 |

## 본문 변경 정도 / 본문 무손실 여부

기존 공개본과 사이트 안내는 유지한다. upstream Studio의 글꼴 처리와 WASM bridge가 바뀌었고 public/fonts의 파일 변경은 없다. 앱의 기존 글꼴 어댑터와 문서 입출력 API를 유지한다.

## 검증 결과

- [#165 필수 검사](https://github.com/postmelee/alhangeul-tauri/actions/runs/51906914418) 3개 통과. 공식 태그, gitlink, Cargo.lock 4개 버전, upstream Cargo.lock 해시 및 번들 6개 크기·해시 일치.
- pnpm install --frozen-lockfile 성공. pnpm run으로 check:product-version(5곳), check:product-boundary(935개), check:release-metadata, check:rhwp-pin, check:committed-rhwp 통과.
- 초기 실행에서 0.1.5 고정 단언과 부분 체크아웃의 예제·공용 모듈 누락을 확인했다. 버전 단언을 조정하고 같은 태그의 예제, 글꼴 데이터와 의존 모듈을 확보했다.
- test:automation 1425/1425, test:upstream 39/39, test:studio 44개 파일 296/296 통과. build:studio 성공. 큰 청크와 동적 가져오기 경고가 남았다.
- git diff --check 통과. 외부 의존성의 추적 소스 수정 없음.

## 잔여 위험

Windows·Linux 설치본의 기능과 실제 업데이트 서명 검증이 남았다. 운영 업데이트 검증 워크플로의 대상 선택지는 0.1.3·0.1.4에 한정돼 있다.

## 다음 단계 영향

소스 PR 병합 후 main의 같은 커밋에서 일반 빌드와 비게시 updater 빌드를 실행한다.

## 승인 요청

Stage 2는 일괄 승인 범위다. 태그 생성과 공개는 대기한다.
