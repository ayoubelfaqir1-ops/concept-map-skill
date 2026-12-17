# Installs the concept-map skill for your AI tool (Windows PowerShell 5.1 or PowerShell 7).
#
#   & ([scriptblock]::Create((irm https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.ps1))) antigravity
#
#   Tool:      claude-code | codex | antigravity | gemini-cli | agents   (leave it out to choose from a menu)
#   -Project   install in the current project only, instead of for all projects
#   -Uninstall remove the skill
#
# Run it again at any time to update.
param(
  [string]$Tool = "",
  [switch]$Project,
  [switch]$Uninstall
)
$ErrorActionPreference = "Stop"
$Repo   = if ($env:CONCEPT_MAP_REPO)   { $env:CONCEPT_MAP_REPO }   else { "ayoubelfaqir1-ops/concept-map-skill" }
$Branch = if ($env:CONCEPT_MAP_BRANCH) { $env:CONCEPT_MAP_BRANCH } else { "main" }
$Skill  = "concept-map"
$HomeDir = [Environment]::GetFolderPath("UserProfile")

if (-not $Tool) {
  Write-Host "Which tool do you use?"
  Write-Host "  1) Claude Code   2) Codex   3) Antigravity   4) Gemini CLI   5) Other (~\.agents\skills)"
  $n = Read-Host "Choose 1-5"
  switch ($n) { "1" { $Tool = "claude-code" } "2" { $Tool = "codex" } "3" { $Tool = "antigravity" } "4" { $Tool = "gemini-cli" } "5" { $Tool = "agents" } default { throw "Invalid choice" } }
}

$cwd = (Get-Location).Path
if ($Project) {
  switch ($Tool) {
    "claude-code" { $Dest = Join-Path $cwd ".claude\skills" }
    { $_ -in "codex","antigravity","gemini-cli","agents" } { $Dest = Join-Path $cwd ".agents\skills" }
    default { throw "Unknown tool: $Tool (use claude-code, codex, antigravity, gemini-cli or agents)" }
  }
} else {
  switch ($Tool) {
    "claude-code" { $Dest = Join-Path $HomeDir ".claude\skills" }
    { $_ -in "codex","agents" } { $Dest = Join-Path $HomeDir ".agents\skills" }
    "antigravity" { $Dest = Join-Path $HomeDir ".gemini\config\skills" }
    "gemini-cli"  { $Dest = Join-Path $HomeDir ".gemini\skills" }
    default { throw "Unknown tool: $Tool (use claude-code, codex, antigravity, gemini-cli or agents)" }
  }
}
$Target = Join-Path $Dest $Skill

if ($Uninstall) {
  if (Test-Path $Target) { Remove-Item -Recurse -Force $Target }
  Write-Host "Removed $Target"
  return
}

$Tmp = Join-Path ([IO.Path]::GetTempPath()) ("concept-map-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force $Tmp | Out-Null
try {
  if ($env:CONCEPT_MAP_SRC) {
    # local copy of the repository (used for testing)
    Copy-Item -Recurse $env:CONCEPT_MAP_SRC (Join-Path $Tmp "repo")
    $Src = Join-Path $Tmp "repo"
  } else {
    Write-Host "Downloading $Repo ($Branch)..."
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    $Zip = Join-Path $Tmp "repo.zip"
    Invoke-WebRequest -UseBasicParsing "https://github.com/$Repo/archive/refs/heads/$Branch.zip" -OutFile $Zip
    Expand-Archive -Path $Zip -DestinationPath $Tmp -Force
    $Src = (Get-ChildItem -Directory $Tmp | Select-Object -First 1).FullName
  }
  if (-not (Test-Path (Join-Path $Src "$Skill\SKILL.md"))) { throw "Could not find $Skill\SKILL.md in the download." }

  New-Item -ItemType Directory -Force $Dest | Out-Null
  if (Test-Path $Target) { Remove-Item -Recurse -Force $Target }
  Copy-Item -Recurse (Join-Path $Src $Skill) $Target
} finally {
  Remove-Item -Recurse -Force $Tmp -ErrorAction SilentlyContinue
}

if ((Test-Path (Join-Path $Target "SKILL.md")) -and (Test-Path (Join-Path $Target "template.html"))) {
  Write-Host "Installed: $Target" -ForegroundColor Green
} else {
  throw "Install failed: SKILL.md is not in $Target"
}

switch ($Tool) {
  "claude-code" { Write-Host 'Next: start Claude Code and ask "make me a concept map of ..." (or type /concept-map).' }
  "codex"       { Write-Host 'Next: restart Codex, then type $concept-map followed by your topic.' }
  "antigravity" { Write-Host "Next: start a new conversation in Antigravity and type /concept-map followed by your topic." }
  "gemini-cli"  { Write-Host "Next: in Gemini CLI, run /skills reload, then ask for a concept map." }
  default       { Write-Host "Next: ask your agent for a concept map of a topic." }
}
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Tip: install Node.js (nodejs.org) to get colour icons in your maps. Without it, maps use line icons."
}
