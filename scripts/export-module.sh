#!/usr/bin/env bash
set -euo pipefail

MODULE="${1:-}"
if [[ -z "$MODULE" ]]; then
    echo "Usage: $0 <module_number>"
    echo "Example: $0 00"
    exit 1
fi

MODULE_DIR="mobileModule${MODULE}"
if [[ ! -d "$MODULE_DIR" ]]; then
    echo "Error: $MODULE_DIR not found in current directory"
    exit 1
fi

# Determine turn-in folder name based on module
# These match the 42 subject expectations
 case "$MODULE" in
    00) TURNIN="mobileModule00" ;;
    01) TURNIN="mobileModule01" ;;
    02) TURNIN="mobileModule02" ;;
    03) TURNIN="mobileModule03" ;;
    04) TURNIN="mobileModule04" ;;
    05) TURNIN="mobileModule05" ;;
    *)  echo "Unknown module: $MODULE"; exit 1 ;;
esac

TMP_DIR=$(mktemp -d)
EXPORT_DIR="${TMP_DIR}/${TURNIN}"

echo "Exporting ${MODULE_DIR} → ${EXPORT_DIR} ..."

# Copy module folder
cp -r "$MODULE_DIR" "$EXPORT_DIR"

# Remove non-turn-in artifacts
find "$EXPORT_DIR" -type d -name node_modules -exec rm -rf {} + 2>/dev/null || true
find "$EXPORT_DIR" -type d -name .git -exec rm -rf {} + 2>/dev/null || true
find "$EXPORT_DIR" -type d -name .github -exec rm -rf {} + 2>/dev/null || true
find "$EXPORT_DIR" -type d -name .vscode -exec rm -rf {} + 2>/dev/null || true
find "$EXPORT_DIR" -type d -name .idea -exec rm -rf {} + 2>/dev/null || true
find "$EXPORT_DIR" -type f -name AGENTS.md -delete 2>/dev/null || true
find "$EXPORT_DIR" -type d -name scripts -exec rm -rf {} + 2>/dev/null || true

# Remove any broken symlinks
find "$EXPORT_DIR" -xtype l -delete 2>/dev/null || true

# Init fresh repo
cd "$EXPORT_DIR"
git init
git add -A
git commit -m "turn-in: ${TURNIN}"

echo ""
echo "✅ Export ready at: ${EXPORT_DIR}"
echo ""
echo "Next steps for 42 turn-in:"
echo "  cd ${EXPORT_DIR}"
echo "  git remote add origin <42-intra-git-url>"
echo "  git push -u origin main"
echo ""
echo "To inspect before push:"
echo "  tree -L 2 ${EXPORT_DIR}"
echo ""
