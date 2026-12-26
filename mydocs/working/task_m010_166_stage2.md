# Task #166 Stage 2 — v0.1.6 비게시 빌드와 설치 검증

[이슈 #166](https://github.com/postmelee/alhangeul-tauri/issues/166) · [구현계획서](../plans/task_m010_166_impl.md) · [Stage 1](task_m010_166_stage1.md)

## 단계 목적

작업지시자가 2026-12-26에 승인한 범위에 따라 rhwp v0.9.3 기반의 동일한 main 소스에서 설치 파일을 만들고 공개 전 검토 대상을 확정한다.

## 산출물

| 파일 | 변경 요약 |
|---|---|
| [버전 기록](../../docs/releases/v0.1.6.md)과 [안내 초안](../../docs/releases/v0.1.6.notes.json) | 소스, 설치 환경, 제한, 사용자 변경 안내와 해시 |
| [설치 입력](task_m010_166.json)과 [일반 Windows 입력](task_m010_166_ordinary.json) | 생산 실행, 아카이브, 형식, 내부 경로와 파일 해시 |
| [2.1](task_m010_166_stage2.1.md) · [2.2](task_m010_166_stage2.2.md) · [2.3](task_m010_166_stage2.3.md) | 일반·서명 산출물 선택과 검증 범위 |
| [2.4](task_m010_166_stage2.4.md) · [2.5](task_m010_166_stage2.5.md) · [2.6](task_m010_166_stage2.6.md) | Windows 시험 환경과 예제 준비 보정, 실패 실행 및 재개 근거 |

## 본문 변경 정도 / 본문 무손실 여부

[#165](https://github.com/postmelee/alhangeul-tauri/pull/165)와 [#167](https://github.com/postmelee/alhangeul-tauri/pull/167)의 필수 검사를 통과하고
[#168](https://github.com/postmelee/alhangeul-tauri/pull/168)로 main `0c63d9f79e4ee931c5517c20ad6e72671bad8eb7`에 통합했다.
검증 브랜치에서 WebView2 드라이버와 PDF 입력 준비만 보정하고 제품·번들·사이트는 유지했다. 기존 공개본은 v0.1.5다.

## 검증 결과

### 빌드·서명과 재검산

- [일반 전체 실행](https://github.com/postmelee/alhangeul-tauri/actions/runs/51909780423) — artifact, all/full, run_tests=true. 세 플랫폼 빌드·Core, 썸네일, Windows 설치 계약 통과. check:desktop-artifacts 세 플랫폼 통과. Linux의 대소문자 구분 경로를 보존해 재검증했다.
- [비게시 서명](https://github.com/postmelee/alhangeul-tauri/actions/runs/51909803210) — updater, release 환경 승인, publish_release=false. 두 빌드 및 서명 명세 검사 통과, 게시 단계 skipped. 두 생산 실행의 소스와 워크플로 커밋은 위 main SHA와 같다.
- pnpm run check:updater-artifacts로 Minisign 3종을 검증하고 다시 생성한 명세와 받은 명세가 일치했다. 공개키 지문 `9f86f804067eff359cd32707137dfaaea8710450985dda86b0392da5db63b8f8`.
- pnpm run typecheck:gui, test:automation 1426/1426, check:release-notes 6개, test:release-notes 124/124 통과. generate:release-notes 재생성 결과 3개 파일 모두 동일. git diff --check 통과.

### 설치·문서·출력

| 실행 | 실제 관측 |
|---|---|
| [Ubuntu 22.04 DEB x64](https://github.com/postmelee/alhangeul-tauri/actions/runs/51920431093) | 전체 GUI 14개 단계 성공. HWP·HWPX 편집·저장·재열기, 새 문서, 끌어놓기, PDF, 시스템 인쇄와 썸네일. nativePrint·webdriver 종료 0 |
| [Fedora 44 Xfce RPM](https://github.com/postmelee/alhangeul-tauri/actions/runs/51923572897) · [Ubuntu 24.04 DEB arm64](https://github.com/postmelee/alhangeul-tauri/actions/runs/51923585628) | 두 패키지 설치와 문서 시험 통과. 검증 코드 `01132acc` |
| [Windows 2025 NSIS·MSI 및 Ubuntu 22.04 AppImage](https://github.com/postmelee/alhangeul-tauri/actions/runs/51924796329) | 서명한 세 파일의 실제 실행 및 HWP·HWPX 저장·재열기 통과. AppImage 원본 FUSE 실행, Windows 제거와 정책 복원 확인. 검증 코드 `39304662` |
| [Windows 직접 PDF](https://github.com/postmelee/alhangeul-tauri/actions/runs/51936269336) | 서명 NSIS. 최초 실행과 재시작 후 덮어쓰기에서 HWP 6쪽·HWPX 10쪽. 편집 표시·원본 보존, PDF 4개 원시 파일과 분석본의 해시 일치. 검증 코드 `f51b554d` |
| [Windows 시스템 인쇄](https://github.com/postmelee/alhangeul-tauri/actions/runs/51935978152) | 일반 빌드 NSIS·MSI의 추가 검증. Worker·인쇄 취소·Microsoft Print to PDF·편집기 복귀·제거·정책 복원 통과. 검증 코드 `52595b5c` |

- Linux에서 직접 PDF는 6쪽과 10쪽, GTK·CUPS는 각 6쪽으로 A4 세로다. HWP 본문과 HWPX 표를 표본 판독했다. CUPS 출력의 Poppler Type 3 글리프 경계 경고가 있었다. 확인한 쪽의 한글은 판독 가능했다.
- Windows 직접 PDF의 표지, 표와 양식 첫 쪽을 확인했다. 시스템 인쇄는 두 설치 형식 모두 Letter 세로 6쪽으로, 720픽셀 회색조 렌더링의 각 쪽 SHA-256이 일치했다. 1·5쪽의 제목과 표를 판독했다. 물리 프린터, 모든 페이지의 육안 판독, Windows 가상 인쇄본 텍스트 검색은 범위 밖이다.

### 아카이브 식별자

| 실행 | 이름 | ID | ZIP SHA-256 | 만료 UTC |
|---|---|---|---|---|
| 51909780423 | alhangeul-desktop-linux-x64 | 17899821372 | `3809f90544ff6f6207bb64a60a2365b78c9d2d4c69fef461cd55e86f10093cc2` | 2027-01-09T07:34:11Z |
| 51909780423 | alhangeul-desktop-windows-x64 | 17899759783 | `640454ec5efdc4e645370e68fb398e59136d6c1d53ecc6b9043f22a50dd67358` | 2027-01-09T07:53:58Z |
| 51909780423 | alhangeul-desktop-linux-arm64 | 17899555352 | `af03b8859b645b11031a1e3c645cf24b4a894e27424b02e80c60feabcd00cf4a` | 2027-01-09T07:20:12Z |
| 51909803210 | alhangeul-updater-release-inventory | 17902752654 | `1d19681ae76c7d788c1e9583ee4a951883adcb09774da24fa74b1b9edfa5c32c` | 2027-01-09T08:49:48Z |
| 51909803210 | alhangeul-updater-windows-x64 | 17902013386 | `dcc5033cd250e80509aee662ea0556bbcbe12df100801179f871d5f59226add8` | 2027-01-09T08:49:14Z |
| 51909803210 | alhangeul-updater-linux-x64 | 17901973600 | `9cc8184ac188f334f051b56f1935847216fc13e126e6cedb510def533afa30d6` | 2027-01-09T08:38:41Z |
| 51920431093 | alhangeul-linux-gui-51920431093 | 17901559050 | `b0394cf699c90ab40973bae26d497377f05af368fd4aa724263bdef2a512748c` | 2027-01-02T08:28:45Z |
| 51923572897 | alhangeul-final-rpm-vm-51923572897 | 17902492484 | `0a92e45834a4471f2602e33131c19aeeaf39ee8ba0c02c6bfc705f19810c04f2` | 2027-03-26T08:44:45Z |
| 51923585628 | alhangeul-final-arm64-51923585628 | 17902544463 | `045fff2d4dc2ab41cf5926f6feb84ecb6a15c66aba66022051a7d6c49058a177` | 2027-03-26T08:44:52Z |
| 51924796329 | alhangeul-final-nsis-51924796329 | 17903856502 | `1483c307f853d0e5bf7a46bdd8dc22c66d506d61c1b8b6667d7aeb533b295a96` | 2027-03-26T08:56:27Z |
| 51924796329 | alhangeul-final-msi-51924796329 | 17903772200 | `3e0bfef568949dd6d09cf30c4546d60731328872df0c9b37da956920705444af` | 2027-03-26T08:56:27Z |
| 51924796329 | alhangeul-final-appimage-51924796329 | 17902669357 | `5318d173e7f5fdea0a77ef53829f1d90b4a9702eed853b98c008eb83b876952f` | 2027-03-26T08:56:27Z |
| 51936269336 | windows-pdf-analysis-51936269336 | 17908525260 | `c9519bc3030c46c50319646336d2accb9fb988744ac182f8b0363ab6e6a1c2da` | 2027-01-02T10:56:33Z |
| 51936269336 | windows-pdf-raw-51936269336 | 17907024308 | `2be330e0375cc01f89f88f502bb7a5220abe7bdd0140d9084e0aed55eaf3ce1a` | 2027-01-02T10:55:37Z |
| 51935978152 | alhangeul-final-nsis-51935978152 | 17908191893 | `888786aa7b4e190308b77c3448bd0ec70fceeffc0d42737237c31fbb4ad88775` | 2027-03-26T10:40:01Z |
| 51935978152 | alhangeul-final-msi-51935978152 | 17906889185 | `10f19407c1adec497d1f8ffcc6fcf757d50fd5f19849bbe197bc642f1a9927dc` | 2027-03-26T10:40:01Z |

### 공개 검토 대상

처음 일곱 파일은 비게시 서명 실행에서, 나머지 세 설치 파일은 일반 실행에서 선택했다.

| 파일 | 바이트 | SHA-256 |
|---|---:|---|
| `Alhangeul_0.1.6_x64-setup.exe` | 82631314 | `0ede288aff7a7dd3211aaecdb789573ffdaa552283b279bb1701ad45ef67bcd6` |
| `Alhangeul_0.1.6_x64-setup.exe.sig` | 420 | `885089caad58008838355e90a9e8d815e672038f4413b8a93e959091ef70baaa` |
| `Alhangeul_0.1.6_x64_en-US.msi` | 96489472 | `f2f857f6388d1052710b97e2891504e6ceb484d8adfcaf8a976af3d4934a56b9` |
| `Alhangeul_0.1.6_x64_en-US.msi.sig` | 420 | `9424ca5358f64abd7282de885dc34e2d7136704846677e804e81f919ec4ca44e` |
| `Alhangeul_0.1.6_amd64.AppImage` | 157583864 | `f80b897190fc4bbcadc1e111211d76e7be9e5ab3e05cfff449682f754de8e730` |
| `Alhangeul_0.1.6_amd64.AppImage.sig` | 420 | `bf1f57cc85bccb1e3af0b2128be6eef71aab7c38c40af5c7a679f040cd642350` |
| `alhangeul-updater-release-inventory.json` | 2606 | `b9c3b252f3df9c9990cc88209ee0ad5a5cb36f6b723fb0f93f0d97227ea72720` |
| `Alhangeul_0.1.6_amd64.deb` | 101913792 | `ea85bdd5598679fb7a2386f159f97c4d091e2c118037a0c11150f46a650e4bc5` |
| `Alhangeul-0.1.6-1.x86_64.rpm` | 101903430 | `fcc3002ca7a9a1aebac53bb3c16948bb1488b4e9527795feeb5bcdd43acdb33c` |
| `Alhangeul_0.1.6_arm64.deb` | 100915926 | `1268977a84efe8a0ecb8a57537c9d1e54e2380ddda1a9b72d838d9ff37ca3f75` |

11번째 파일 `SHA256SUMS`의 10행을 shasum -a 256 -c로 재검산했다. SHA-256은 `d5b4cbae93e3e62da51a0cc07416c1436ae36ef5c5b441a096d94a22c6a71620`이다.
검토용 `release-body.md` SHA-256은 `0b04874d5b8cfd081d7205dbb2c539c8bf22be0e533e81fcde4e3adecfbdbce7`이다.

## 잔여 위험

- Windows Authenticode 미서명. 일반 NSIS 표준 사용자 시험에서 문서 비트맵 12개와 대조군 4개가 통과했으나 별도 호스팅 셸 활성화는 실패했다. Explorer 화면은 미확인이다. 관리자 설치·UAC 비활성 환경에는 MSI를 권장한다.
- 일반 MSI 설치는 성공했으며 강제 재설치가 반환한 3010의 재부팅 후 상태는 미확인이다. 일반 설치 시험과 서명 파일 수용 결과를 구분한다.
- 운영 업데이트 시험의 대상 선택지는 0.1.3과 0.1.4다. 기존 v0.1.5 설치본에서 v0.1.6으로 전환하려면 실행 입력과 검증 경로를 보완하고 공개 피드에서 별도 확인해야 한다.

## 다음 단계 영향

2026-12-26 조회 시 release 환경에는 필수 검토자가 있고 자체 검토가 허용된다. github-pages는 devel만 허용한다.
원격 v0.1.6 태그·Release를 생성하지 않았다. 승인 후 원격 상태와 소스, 만료 여부를 다시 확인하고 검증한 파일을 그대로 승격한다. 공개 시각을 반영한 최종 안내와 Pages·안정 피드는 원격 파일 검산 후 확인한다.

## 승인 요청

위 설치 환경의 제한과 후보 11개 및 본문을 검토한 뒤 Stage 3 진입 여부를 결정한다. 승인 전까지 태그·Release·Pages와 피드를 유지한다.
