#!/usr/bin/env bash
set -euo pipefail

picom &
PICOM_PID=$!

cleanup() {
    kill "$PICOM_PID" 2>/dev/null || true
}
trap cleanup EXIT

badclaude
