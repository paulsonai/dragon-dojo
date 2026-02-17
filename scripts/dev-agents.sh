#!/bin/bash
# =============================================================================
# 🐉 Dragon Dojo — Multi-Agent Dev Session
# Launches a tmux session with panes for each Claude Code agent
# Usage: ./scripts/dev-agents.sh [--attach]
# =============================================================================

SESSION="dragon-dojo"
PROJECT="$HOME/Projects/dragon-dojo"

# Colors for output
RED='\033[0;31m'
GOLD='\033[0;33m'
NC='\033[0m' # No Color

echo -e "${GOLD}🐉 Dragon Dojo — Summoning the agents...${NC}"

# Kill existing session if it exists
tmux kill-session -t "$SESSION" 2>/dev/null

# ─── Window 0: Orchestrator ───────────────────────────────────────────────────
tmux new-session -d -s "$SESSION" -n "orchestrator" -c "$PROJECT"
tmux send-keys -t "$SESSION:orchestrator" "echo '🐉 Orchestrator — Dragon Dojo HQ'" Enter
tmux send-keys -t "$SESSION:orchestrator" "echo 'Run: claude (main workspace)'" Enter
# Optional: uncomment to auto-launch claude
# tmux send-keys -t "$SESSION:orchestrator" "claude" Enter

# ─── Window 1: Pixel Dragon (Frontend) ───────────────────────────────────────
tmux new-window -t "$SESSION" -n "🎨 pixel" -c "$PROJECT/apps/web"
tmux send-keys -t "$SESSION:🎨 pixel" "echo '🎨 Pixel Dragon — Frontend agent'" Enter
tmux send-keys -t "$SESSION:🎨 pixel" "# claude --workspace ~/.openclaw/workspace-frontend" Enter

# Split the frontend window: top = claude agent, bottom = dev server
tmux split-window -t "$SESSION:🎨 pixel" -v -c "$PROJECT/apps/web"
tmux send-keys -t "$SESSION:🎨 pixel.1" "echo '🌐 npm run dev (port 3000) — run when ready'" Enter
# tmux send-keys -t "$SESSION:🎨 pixel.1" "npm run dev" Enter

# ─── Window 2: API Sensei (Backend) ───────────────────────────────────────────
tmux new-window -t "$SESSION" -n "⚙️ api" -c "$PROJECT/apps/api"
tmux send-keys -t "$SESSION:⚙️ api" "echo '⚙️  API Sensei — Backend agent'" Enter
tmux send-keys -t "$SESSION:⚙️ api" "# claude --workspace ~/.openclaw/workspace-backend" Enter

# Split: agent top, dev server bottom
tmux split-window -t "$SESSION:⚙️ api" -v -c "$PROJECT/apps/api"
tmux send-keys -t "$SESSION:⚙️ api.1" "echo '🔌 npm run dev (port 3001) — run when ready'" Enter
# tmux send-keys -t "$SESSION:⚙️ api.1" "npm run dev" Enter

# ─── Window 3: The Critic (Reviewer) ──────────────────────────────────────────
tmux new-window -t "$SESSION" -n "🔍 critic" -c "$PROJECT"
tmux send-keys -t "$SESSION:🔍 critic" "echo '🔍 The Critic — Code review agent'" Enter
tmux send-keys -t "$SESSION:🔍 critic" "gh pr list" Enter
# tmux send-keys -t "$SESSION:🔍 critic" "claude --workspace ~/.openclaw/workspace-reviewer" Enter

# ─── Window 4: Test Dragon ────────────────────────────────────────────────────
tmux new-window -t "$SESSION" -n "🧪 tests" -c "$PROJECT"
tmux send-keys -t "$SESSION:🧪 tests" "echo '🧪 Test Dragon — Testing agent'" Enter
tmux send-keys -t "$SESSION:🧪 tests" "# claude --workspace ~/.openclaw/workspace-tester" Enter

# ─── Window 5: Guardian (Security) ───────────────────────────────────────────
tmux new-window -t "$SESSION" -n "🔒 guard" -c "$PROJECT"
tmux send-keys -t "$SESSION:🔒 guard" "echo '🔒 Guardian — Security agent'" Enter
tmux send-keys -t "$SESSION:🔒 guard" "npm audit 2>/dev/null || echo 'Run npm install first'" Enter
# tmux send-keys -t "$SESSION:🔒 guard" "claude --workspace ~/.openclaw/workspace-security" Enter

# ─── Window 6: Bug Hunter (Debug) ────────────────────────────────────────────
tmux new-window -t "$SESSION" -n "🐛 debug" -c "$PROJECT"
tmux send-keys -t "$SESSION:🐛 debug" "echo '🐛 Bug Hunter — Debug agent'" Enter
tmux send-keys -t "$SESSION:🐛 debug" "# claude --workspace ~/.openclaw/workspace-debug" Enter

# ─── Window 7: Git / GitHub ───────────────────────────────────────────────────
tmux new-window -t "$SESSION" -n "git" -c "$PROJECT"
tmux send-keys -t "$SESSION:git" "git log --oneline -10" Enter

# ─── Return to Orchestrator ───────────────────────────────────────────────────
tmux select-window -t "$SESSION:orchestrator"

echo -e "${GOLD}🐉 Dragon Dojo session ready!${NC}"
echo -e "Windows: orchestrator | 🎨 pixel | ⚙️ api | 🔍 critic | 🧪 tests | 🔒 guard | 🐛 debug | git"
echo ""
echo -e "${RED}Attaching...${NC}"
sleep 0.5

# Attach (or just print command if called from a non-interactive context)
if [ -t 0 ] || [ "${1}" = "--attach" ]; then
  tmux attach -t "$SESSION"
else
  echo "Session created. Run: tmux attach -t $SESSION"
fi
