#!/usr/bin/env bash
# Build a Marp deck with the Infobip brand theme.
#
# Usage: scripts/build-slides.sh [html|pdf|pptx|png|serve] [slides/deck.en.md]
#
# The deck exists in two languages: slides/deck.en.md (default) and slides/deck.hr.md.
#
# The theme and the deck contain %%PLACEHOLDER%% tokens (fonts, logos, shapes).
# They are replaced in build/ copies by the infobip-brand plugin's inject-fonts.sh,
# so brand assets are never committed to this repo and never pass through an LLM.
#
# `serve` starts a Marp server on build/ (http://localhost:$PORT, default 8080) and
# re-prepares build/ whenever a file under slides/ changes; the browser reloads itself.
#
# Env:
#   BRAND_PLUGIN_DIR  override the infobip-brand plugin directory
#                     (default: newest ~/.claude/plugins/cache/*/infobip-brand/*/)
#   PORT              port for `serve` (default 8080)
set -euo pipefail

FORMAT="${1:-html}"
SRC="${2:-slides/deck.en.md}"

cd "$(dirname "$0")/.."

MARP="./node_modules/.bin/marp"
[ -x "$MARP" ] || { echo "ERROR: marp not installed, run 'npm install' first" >&2; exit 1; }
[ -f "$SRC" ] || { echo "ERROR: $SRC not found" >&2; exit 1; }

BRAND_DIR="${BRAND_PLUGIN_DIR:-$(ls -d "$HOME"/.claude/plugins/cache/*/infobip-brand/*/ 2>/dev/null | sort -V | tail -1)}"
INJECT="${BRAND_DIR%/}/scripts/inject-fonts.sh"
[ -f "$INJECT" ] || { echo "ERROR: infobip-brand plugin not found (looked for $INJECT). Set BRAND_PLUGIN_DIR." >&2; exit 1; }

NAME="$(basename "$SRC" .md)"
OUT_DIR="build"

prepare() {
  mkdir -p "$OUT_DIR/theme"
  cp slides/theme/infobip.css "$OUT_DIR/theme/infobip.css"
  cp "$SRC" "$OUT_DIR/$NAME.md"
  if [ -d slides/assets ]; then rm -rf "$OUT_DIR/assets"; cp -R slides/assets "$OUT_DIR/assets"; fi

  bash "$INJECT" "$OUT_DIR/theme/infobip.css" > /dev/null
  bash "$INJECT" "$OUT_DIR/$NAME.md" > /dev/null
  node scripts/flatten-svg.mjs "$OUT_DIR/$NAME.md"
}

prepare

COMMON=(--no-stdin --html --theme "$OUT_DIR/theme/infobip.css" --allow-local-files)

case "$FORMAT" in
  html) "$MARP" "${COMMON[@]}" "$OUT_DIR/$NAME.md" -o "$OUT_DIR/$NAME.html" ;;
  pdf)  "$MARP" "${COMMON[@]}" --pdf "$OUT_DIR/$NAME.md" -o "$OUT_DIR/$NAME.pdf" ;;
  pptx) "$MARP" "${COMMON[@]}" --pptx "$OUT_DIR/$NAME.md" -o "$OUT_DIR/$NAME.pptx" ;;
  png)  "$MARP" "${COMMON[@]}" --images png "$OUT_DIR/$NAME.md" -o "$OUT_DIR/$NAME.png" ;;
  serve)
    export PORT="${PORT:-8080}"
    touch "$OUT_DIR/.stamp"
    # Marp's server watches build/ and reloads the browser; we keep build/ in sync with slides/.
    "$MARP" --server --html --theme "$OUT_DIR/theme/infobip.css" --allow-local-files "$OUT_DIR" &
    SERVER_PID=$!
    trap 'kill $SERVER_PID 2>/dev/null' EXIT INT TERM
    echo "Open http://localhost:$PORT/$NAME.md  (Ctrl+C to stop)"
    while kill -0 "$SERVER_PID" 2>/dev/null; do
      sleep 1
      if [ -n "$(find slides -type f -newer "$OUT_DIR/.stamp" -print -quit)" ]; then
        touch "$OUT_DIR/.stamp"
        prepare
        echo "Rebuilt $OUT_DIR/$NAME.md"
      fi
    done
    exit 0
    ;;
  *) echo "ERROR: unknown format '$FORMAT' (html|pdf|pptx|png|serve)" >&2; exit 1 ;;
esac

echo "Built $OUT_DIR/$NAME.$FORMAT"
