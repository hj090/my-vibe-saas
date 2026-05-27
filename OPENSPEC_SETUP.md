# OpenSpec 세팅 가이드 (Claude Code용)

> [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) — Spec-Driven Development for AI coding assistants
> 작성일: 2026-05-27

OpenSpec은 AI 코딩 어시스턴트와 **"무엇을 만들지"를 먼저 합의한 뒤 구현**으로 넘어가도록 도와주는 도구예요. Claude Code와는 슬래시 커맨드(`/opsx:propose`, `/opsx:apply`, `/opsx:archive`)로 통합됩니다.

본 가이드는 Windows 사용자가 이 프로젝트(`일정 관리 웹앱`)에 OpenSpec을 설치하고 Claude Code에서 바로 사용할 수 있게 만드는 4단계를 다룹니다.

---

## 사전 요구사항

다음 세 가지가 필요해요.

1. **Node.js 20.19.0 이상** — OpenSpec CLI가 npm 패키지로 배포됨
2. **Claude Code** — 터미널에서 `claude` 명령어로 실행하는 Anthropic의 공식 CLI ([설치 가이드](https://docs.claude.com/en/docs/claude-code))
3. **이 프로젝트 폴더** — 지금 보고 계신 `C:\Users\ASUS\OneDrive\문서\Claude\Projects\일정 관리 웹앱`

### Node.js 버전 확인

PowerShell이나 Windows Terminal을 열고:

```powershell
node --version
```

`v20.19.0` 이상이면 OK. 그보다 낮거나 설치가 안 되어 있으면 [nodejs.org](https://nodejs.org/)에서 LTS 버전을 받아 설치하세요. (Windows에서는 `winget install OpenJS.NodeJS.LTS` 도 됨)

---

## 1단계 — OpenSpec 전역 설치

PowerShell에서:

```powershell
npm install -g @fission-ai/openspec@latest
```

설치 후 확인:

```powershell
openspec --version
```

> **권한 에러가 나면**: PowerShell을 관리자 권한으로 다시 열거나, `npm config set prefix "$env:APPDATA\npm"`을 한 번 실행한 뒤 재시도하세요.

---

## 2단계 — 프로젝트 폴더로 이동

PowerShell에서 한글 폴더명이 깨지지 않게 따옴표로 감싸서 이동합니다.

```powershell
cd "C:\Users\ASUS\OneDrive\문서\Claude\Projects\일정 관리 웹앱"
```

`ls`로 현재 폴더에 DESIGN.md, PRD.md 등이 보이는지 확인하세요.

---

## 3단계 — Claude Code 타겟으로 init

OpenSpec을 Claude Code용으로 초기화합니다. 비대화형 모드로 한 줄에 끝내려면:

```powershell
openspec init --tools claude --profile core
```

이 명령이 끝나면 프로젝트 안에 다음 구조가 생깁니다.

```
일정 관리 웹앱/
├── openspec/
│   ├── specs/          # 시스템이 "지금" 어떻게 동작하는지의 진실 (도메인별)
│   ├── changes/        # 진행 중인 변경 제안 (제안마다 폴더 하나)
│   └── config.yaml     # 프로젝트 설정 (선택)
├── .claude/
│   ├── skills/
│   │   ├── openspec-propose/SKILL.md
│   │   ├── openspec-explore/SKILL.md
│   │   ├── openspec-apply-change/SKILL.md
│   │   └── openspec-archive-change/SKILL.md
│   └── commands/
│       └── opsx/
│           ├── propose.md       # /opsx:propose 슬래시 커맨드 본체
│           ├── explore.md
│           ├── apply.md
│           └── archive.md
├── DESIGN.md           # (기존)
├── PRD.md              # (기존)
├── FEATURES.md         # (기존)
├── ARCHITECTURE.md     # (기존)
├── API.md              # (기존)
└── DATABASE.md         # (기존)
```

`.claude/commands/opsx/` 안의 파일들이 Claude Code에서 `/opsx:propose`, `/opsx:apply`, `/opsx:archive` 같은 슬래시 커맨드로 노출됩니다.

> **확장 워크플로우(`/opsx:new`, `/opsx:continue`, `/opsx:ff`, `/opsx:verify` 등)도 쓰고 싶다면**: `openspec config profile`을 실행해서 expanded 프로필을 고른 뒤 `openspec update`를 다시 실행하세요.

---

## 4단계 — Claude Code에서 사용 시작

같은 프로젝트 폴더에서 Claude Code를 실행:

```powershell
claude
```

그리고 슬래시 커맨드를 입력:

```
/opsx:propose 핀 카드에 반복 일정(RRULE) 지원 추가
```

OpenSpec이 다음 산출물을 자동 생성합니다.

- `openspec/changes/add-recurring-pins/proposal.md` — 왜·무엇을 바꾸는지
- `openspec/changes/add-recurring-pins/specs/` — ADDED/MODIFIED/REMOVED 델타 스펙
- `openspec/changes/add-recurring-pins/design.md` — 기술 접근
- `openspec/changes/add-recurring-pins/tasks.md` — 구현 체크리스트

그 다음 `/opsx:apply`로 구현을 진행하고, 끝나면 `/opsx:archive`로 메인 스펙에 머지합니다.

---

## 기존 문서와의 연결 가이드

이미 작성하신 `PRD.md`, `FEATURES.md`, `ARCHITECTURE.md`, `API.md`, `DATABASE.md`, `DESIGN.md`는 OpenSpec의 **"현재 상태 스펙"** 으로 옮겨 두면 좋아요. 권장 매핑은 다음과 같습니다.

| 기존 문서 | OpenSpec 위치 |
|---|---|
| `PRD.md` | `openspec/project.md` (프로젝트 비전, 페르소나, KPI) |
| `FEATURES.md` | `openspec/specs/<도메인>/spec.md`로 분할 — 예: `specs/auth/`, `specs/pins/`, `specs/boards/`, `specs/views/` |
| `API.md` | `openspec/specs/api/spec.md` 또는 도메인별로 분산 |
| `DATABASE.md` | `openspec/specs/data/spec.md` |
| `ARCHITECTURE.md` | `openspec/architecture.md` (참조 문서) |
| `DESIGN.md` | `openspec/design-system.md` (참조 문서) |

Claude Code 안에서 다음처럼 부탁하면 자동으로 분할해줍니다.

```
/opsx:onboard 기존 PRD.md, FEATURES.md, API.md, DATABASE.md를 보고
openspec/specs/ 아래에 도메인별(auth, pins, boards, views)로
초기 스펙을 만들어줘. 각 Requirement는 SHALL/MUST로 표현하고
Scenario는 GIVEN/WHEN/THEN 형식으로 작성.
```

> `/opsx:onboard`는 expanded 프로필에서만 활성화됩니다. core 프로필을 쓰고 있다면 `/opsx:propose`로 같은 작업을 부탁하면 됩니다.

---

## 한 번에 실행하는 PowerShell 스크립트

위 1~3단계를 한 줄로 끝내고 싶으면 `setup-openspec.ps1` 스크립트를 함께 만들어 두었습니다. 같은 폴더에서:

```powershell
powershell -ExecutionPolicy Bypass -File .\setup-openspec.ps1
```

---

## 자주 쓰는 명령 치트시트

PowerShell에서:

```powershell
openspec list                    # 진행 중인 변경 제안 목록
openspec show <change-name>      # 변경 제안 상세 보기
openspec validate <change-name>  # 스펙 포맷 검증
openspec view                    # 인터랙티브 대시보드(브라우저)
openspec update                  # AI 가이던스 파일 최신화 (CLI 업그레이드 후 권장)
```

Claude Code 안에서 (core 프로필):

```
/opsx:propose <설명>      # 새 변경 제안 시작 (proposal + specs + design + tasks 일괄 생성)
/opsx:explore <설명>      # 코드베이스 탐색 후 변경 후보 도출
/opsx:apply              # tasks.md 기반으로 구현 진행
/opsx:archive            # 완료된 변경을 메인 스펙에 머지하고 아카이브
```

확장 프로필을 켰을 때 추가로:

```
/opsx:new <설명>          # proposal만 먼저 (다른 산출물은 단계적으로)
/opsx:continue           # 진행 중인 변경에 산출물 추가
/opsx:ff                 # fast-forward: 모든 산출물을 한 번에 채움
/opsx:verify             # 구현이 스펙을 만족하는지 검증
/opsx:bulk-archive       # 완료된 여러 변경을 일괄 아카이브
/opsx:onboard            # 기존 코드/문서로부터 초기 스펙 생성
```

---

## 트러블슈팅

**`openspec: command not found`** — npm 글로벌 prefix가 PATH에 없을 때. PowerShell에서 `npm config get prefix` 결과의 끝에 `\` 또는 `;`를 붙여 시스템 PATH에 추가하거나, 새 터미널을 열어보세요.

**`EACCES` / 권한 거부** — 관리자 권한 PowerShell로 다시 실행하거나, npm prefix를 사용자 폴더로 옮기세요: `npm config set prefix "$env:APPDATA\npm"`.

**Claude Code에서 슬래시 커맨드가 안 보임** — Claude Code를 프로젝트 루트(`일정 관리 웹앱/`)에서 실행했는지 확인하세요. `.claude/commands/opsx/` 가 인식되어야 합니다. `/help` 또는 `/`를 눌러 커맨드 목록을 확인할 수 있어요.

**한글 폴더명 깨짐** — PowerShell의 코드 페이지를 UTF-8로: `chcp 65001`. 또는 Windows Terminal을 쓰시면 보통 문제없어요.

**`openspec update`로 강제 재생성** — Claude Code용 슬래시 커맨드가 누락되거나 OpenSpec을 업그레이드한 뒤에는 프로젝트 폴더에서 `openspec update`를 실행하면 `.claude/` 하위가 다시 채워집니다.

---

## 참고 링크

- 공식 저장소: https://github.com/Fission-AI/OpenSpec
- Getting Started: https://github.com/Fission-AI/OpenSpec/blob/main/docs/getting-started.md
- Supported Tools: https://github.com/Fission-AI/OpenSpec/blob/main/docs/supported-tools.md
- Commands: https://github.com/Fission-AI/OpenSpec/blob/main/docs/commands.md
- Discord 커뮤니티: https://discord.gg/YctCnvvshC
