# Task #166 Stage 2.2 — 비게시 서명 빌드와 설치 검증 입력

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md)

## 단계 목적

서명된 Windows x64 NSIS·MSI와 Linux x64 AppImage의 검증 대상을 고정한다.

## 산출물과 본문 보존

[검증 입력](task_m010_166.json)에 세 파일의 생산 실행, 아카이브 ID·SHA-256, 내부 경로·해시와 검증 대상을 추가했다. 기존 Linux 패키지 입력과 제품 파일은 유지한다.

## 검증 결과

- [비게시 updater 실행](https://github.com/postmelee/alhangeul-tauri/actions/runs/51909803210)이 일반 빌드와 같은 main 0c63d9f79e4ee931c5517c20ad6e72671bad8eb7에서 두 플랫폼 빌드와 세 파일의 서명·통합 명세 검사를 통과했다. 게시 작업은 skipped다.
- 명세 아카이브 17902752654의 SHA-256은 1d19681ae76c7d788c1e9583ee4a951883adcb09774da24fa74b1b9edfa5c32c로 GitHub 값과 일치했다. validateReleaseInventory로 구조를 확인하고 커밋·태그·고정 공개키 지문을 대조했다.
- validateCandidate 다섯 형식과 git diff --check 통과.

## 잔여 위험과 다음 단계 영향

원격 서명 검증과 별도로 내려받은 실제 파일로 재검산하고 설치·문서 시나리오를 확인한다. Windows Authenticode 서명은 이번 범위에서 제외한다.

## 승인 기록

비게시 검증에 대한 승인만 적용한다. 태그·Release·Pages 및 피드 전환은 진행하지 않았다.
