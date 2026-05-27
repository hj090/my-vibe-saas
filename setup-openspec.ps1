# OpenSpec 자동 설치 스크립트 (Windows PowerShell)
# 사용법: PowerShell에서 프로젝트 폴더로 이동 후
#   powershell -ExecutionPolicy Bypass -File .\setup-openspec.ps1
#
# 옵션:
#   -Profile core      (기본) 4개 핵심 워크플로우만 설치
#   -Profile expanded  확장 워크플로우(/opsx:new, /opsx:verify, /opsx:onboard 등) 포함

param(
    [ValidateSet("core", "expanded")]
    [string]$Profile = "core"
)

$ErrorActionPreference = "Stop"
chcp 65001 > $null  # UTF-8 코드 페이지로 전환 (한글 깨짐 방지)

function Write-Step {
    param([string]$Message)
    Write-Host ""
    Write-Host "==> $Message" -ForegroundColor Cyan
}

function Write-Ok {
    param([string]$Message)
    Write-Host "    [OK] $Message" -ForegroundColor Green
}

function Write-Warn {
    param([string]$Message)
    Write-Host "    [!] $Message" -ForegroundColor Yellow
}

function Write-Err {
    param([string]$Message)
    Write-Host "    [X] $Message" -ForegroundColor Red
}

Write-Host ""
Write-Host "OpenSpec 자동 세팅 (Claude Code용)" -ForegroundColor Magenta
Write-Host "프로필: $Profile" -ForegroundColor Magenta
Write-Host "프로젝트: $(Get-Location)" -ForegroundColor Magenta

# ---- 1. Node.js 버전 확인 ----
Write-Step "Node.js 버전 확인"
try {
    $nodeVersion = (node --version) 2>$null
    if (-not $nodeVersion) { throw "node not found" }
    Write-Ok "Node.js $nodeVersion 감지됨"

    # 버전 비교: 20.19.0 이상이어야 함
    $versionString = $nodeVersion.TrimStart('v')
    $version = [version]$versionString
    $minVersion = [version]"20.19.0"
    if ($version -lt $minVersion) {
        Write-Err "Node.js 20.19.0 이상이 필요합니다. 현재: $nodeVersion"
        Write-Host "    https://nodejs.org/ 에서 LTS 버전을 받아 설치하세요." -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Err "Node.js가 설치되어 있지 않습니다."
    Write-Host "    https://nodejs.org/ 에서 LTS 버전을 받아 설치하세요." -ForegroundColor Yellow
    Write-Host "    또는 winget으로: winget install OpenJS.NodeJS.LTS" -ForegroundColor Yellow
    exit 1
}

# ---- 2. npm 확인 ----
Write-Step "npm 확인"
try {
    $npmVersion = (npm --version) 2>$null
    if (-not $npmVersion) { throw "npm not found" }
    Write-Ok "npm $npmVersion 감지됨"
} catch {
    Write-Err "npm을 찾을 수 없습니다. Node.js를 재설치해 보세요."
    exit 1
}

# ---- 3. OpenSpec 설치 ----
Write-Step "OpenSpec 전역 설치"
try {
    $existing = (npm list -g @fission-ai/openspec --depth=0 2>$null | Select-String "@fission-ai/openspec")
    if ($existing) {
        Write-Ok "이미 설치됨. 최신 버전으로 업그레이드 시도..."
    }
    npm install -g "@fission-ai/openspec@latest"
    if ($LASTEXITCODE -ne 0) { throw "npm install 실패" }
    $openspecVersion = (openspec --version) 2>$null
    Write-Ok "OpenSpec $openspecVersion 설치 완료"
} catch {
    Write-Err "OpenSpec 설치 실패."
    Write-Host "    권한 문제일 수 있습니다. PowerShell을 관리자 권한으로 다시 열거나:" -ForegroundColor Yellow
    Write-Host "      npm config set prefix `"`$env:APPDATA\npm`"" -ForegroundColor Yellow
    Write-Host "    을 한 번 실행한 뒤 재시도하세요." -ForegroundColor Yellow
    exit 1
}

# ---- 4. 프로젝트 디렉토리 확인 ----
Write-Step "프로젝트 폴더 확인"
$projectPath = Get-Location
if (-not (Test-Path "$projectPath\PRD.md")) {
    Write-Warn "현재 폴더에 PRD.md가 없습니다. 올바른 프로젝트 폴더인가요?"
    Write-Host "    현재: $projectPath" -ForegroundColor Yellow
    $confirm = Read-Host "    그래도 진행할까요? (y/N)"
    if ($confirm -ne "y" -and $confirm -ne "Y") {
        Write-Err "사용자가 중단함."
        exit 1
    }
} else {
    Write-Ok "프로젝트 폴더 확인됨: $projectPath"
}

# ---- 5. openspec/ 폴더 백업 (이미 있다면) ----
if (Test-Path "$projectPath\openspec") {
    Write-Step "기존 openspec/ 폴더 발견"
    $backupName = "openspec.backup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
    Write-Warn "기존 폴더를 $backupName 으로 백업하고 새로 init합니다."
    Rename-Item "$projectPath\openspec" $backupName
    Write-Ok "백업 완료: $backupName"
}

# ---- 6. openspec init ----
Write-Step "openspec init 실행 (--tools claude --profile $Profile)"
try {
    openspec init --tools claude --profile $Profile
    if ($LASTEXITCODE -ne 0) { throw "openspec init 실패" }
    Write-Ok "OpenSpec 초기화 완료"
} catch {
    Write-Err "openspec init 실패: $_"
    exit 1
}

# ---- 7. 결과 확인 ----
Write-Step "생성된 파일 확인"
$checks = @(
    @{ Path = "openspec"; Label = "openspec/ 폴더" },
    @{ Path = "openspec\specs"; Label = "openspec/specs/" },
    @{ Path = "openspec\changes"; Label = "openspec/changes/" },
    @{ Path = ".claude\commands\opsx"; Label = ".claude/commands/opsx/" },
    @{ Path = ".claude\skills"; Label = ".claude/skills/" }
)

$allOk = $true
foreach ($check in $checks) {
    if (Test-Path $check.Path) {
        Write-Ok $check.Label
    } else {
        Write-Warn "$($check.Label) 없음 (프로필에 따라 일부 폴더는 안 생성될 수 있음)"
        $allOk = $false
    }
}

# 슬래시 커맨드 개수
if (Test-Path ".claude\commands\opsx") {
    $cmdCount = (Get-ChildItem ".claude\commands\opsx" -Filter "*.md" | Measure-Object).Count
    Write-Ok "$cmdCount 개의 /opsx:* 슬래시 커맨드 설치됨"
}

# ---- 8. 다음 단계 안내 ----
Write-Host ""
Write-Host "=================================================" -ForegroundColor Green
Write-Host "  세팅 완료! 다음 단계로 진행하세요:" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green
Write-Host ""
Write-Host "1. 이 폴더에서 Claude Code 실행:" -ForegroundColor White
Write-Host "     claude" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Claude Code 안에서 첫 제안 만들기:" -ForegroundColor White
Write-Host "     /opsx:propose 핀 카드 반복 일정 지원 추가" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. 기존 PRD/FEATURES/API 문서를 OpenSpec 스펙으로 옮기려면:" -ForegroundColor White
if ($Profile -eq "expanded") {
    Write-Host "     /opsx:onboard" -ForegroundColor Cyan
} else {
    Write-Host "     /opsx:propose 기존 PRD/FEATURES/API/DATABASE 문서를 보고" -ForegroundColor Cyan
    Write-Host "     openspec/specs/ 아래 도메인별 초기 스펙으로 분할" -ForegroundColor Cyan
}
Write-Host ""
Write-Host "더 자세한 내용은 OPENSPEC_SETUP.md 를 참고하세요." -ForegroundColor White
Write-Host ""
