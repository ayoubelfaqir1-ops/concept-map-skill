#!/usr/bin/env bash
# Installs the concept-map skill for your AI tool (macOS / Linux).
#
#   curl -fsSL https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.sh | bash -s <tool> [--project]
#
#   <tool>     claude-code | codex | antigravity | gemini-cli | agents
#   --project  install in the current project only, instead of for all projects
#
# Run it again at any time to update. To remove: ... | bash -s <tool> --uninstall
set -euo pipefail

REPO="${CONCEPT_MAP_REPO:-ayoubelfaqir1-ops/concept-map-skill}"
BRANCH="${CONCEPT_MAP_BRANCH:-main}"
SKILL="concept-map"

TOOL="${1:-}"; shift || true
SCOPE="global"; ACTION="install"
for arg in "$@"; do
  case "$arg" in
    --project)   SCOPE="project" ;;
    --uninstall) ACTION="uninstall" ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done

if [ -z "$TOOL" ]; then
  echo "Which tool do you use?"
  echo "  1) Claude Code   2) Codex   3) Antigravity   4) Gemini CLI   5) Other (~/.agents/skills)"
  printf "Choose 1-5: "
  { read -r n < /dev/tty; } 2>/dev/null || { echo; echo "No keyboard input here: add the tool name, e.g. ... | bash -s antigravity" >&2; exit 1; }
  case "$n" in 1) TOOL=claude-code;; 2) TOOL=codex;; 3) TOOL=antigravity;; 4) TOOL=gemini-cli;; 5) TOOL=agents;; *) echo "Invalid choice" >&2; exit 1;; esac
fi

case "$TOOL:$SCOPE" in
  claude-code:global) DEST="$HOME/.claude/skills" ;;
  claude-code:project) DEST="$PWD/.claude/skills" ;;
  codex:global|agents:global) DEST="$HOME/.agents/skills" ;;
  antigravity:global) DEST="$HOME/.gemini/config/skills" ;;
  gemini-cli:global) DEST="$HOME/.gemini/skills" ;;
  codex:project|antigravity:project|gemini-cli:project|agents:project) DEST="$PWD/.agents/skills" ;;
  *) echo "Unknown tool: $TOOL (use claude-code, codex, antigravity, gemini-cli or agents)" >&2; exit 1 ;;
esac

if [ "$ACTION" = "uninstall" ]; then
  rm -rf "$DEST/$SKILL"
  echo "Removed $DEST/$SKILL"
  exit 0
fi

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
if [ -n "${CONCEPT_MAP_SRC:-}" ]; then
  # local copy of the repository (used for testing)
  cp -r "$CONCEPT_MAP_SRC" "$TMP/repo"
else
  echo "Downloading $REPO ($BRANCH)…"
  curl -fsSL "https://codeload.github.com/$REPO/tar.gz/refs/heads/$BRANCH" | tar -xz -C "$TMP"
  mv "$TMP"/*/ "$TMP/repo"
fi

if [ ! -f "$TMP/repo/$SKILL/SKILL.md" ]; then
  echo "Could not find $SKILL/SKILL.md in the download." >&2; exit 1
fi

mkdir -p "$DEST"
rm -rf "${DEST:?}/$SKILL"
cp -r "$TMP/repo/$SKILL" "$DEST/$SKILL"

if [ -f "$DEST/$SKILL/SKILL.md" ] && [ -f "$DEST/$SKILL/template.html" ]; then
  echo "✓ Installed: $DEST/$SKILL"
else
  echo "Install failed: SKILL.md is not in $DEST/$SKILL" >&2; exit 1
fi

case "$TOOL" in
  claude-code) echo "Next: start Claude Code and ask \"make me a concept map of …\" (or type /concept-map)." ;;
  codex)       echo "Next: restart Codex, then type \$concept-map followed by your topic." ;;
  antigravity) echo "Next: start a new conversation in Antigravity and type /concept-map followed by your topic." ;;
  gemini-cli)  echo "Next: in Gemini CLI, run /skills reload, then ask for a concept map." ;;
  *)           echo "Next: ask your agent for a concept map of a topic." ;;
esac
command -v node >/dev/null 2>&1 || echo "Tip: install Node.js (nodejs.org) to get colour icons in your maps. Without it, maps use line icons."
