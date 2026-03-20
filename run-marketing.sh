#!/bin/bash
# Shaydee Marketing — Autonomous Marketing Agent Launcher
# For Linux dual-boot: add to crontab with: crontab -e
# Example: 0 9 * * * /path/to/run-marketing.sh >> /path/to/marketing.log 2>&1

MARKETING_DIR="/mnt/c/Users/Adam/Desktop/Shaydee Marketing"
# If running native Linux (not WSL), update this path:
# MARKETING_DIR="$HOME/Desktop/Shaydee Marketing"

TIMESTAMP=$(date +%Y-%m-%d)

# Create today's output directory
mkdir -p "$MARKETING_DIR/pipeline-runs/$TIMESTAMP"

# Run the marketing orchestrator
claude --dangerously-skip-permissions \
  -p "You are the Marketing Orchestrator. Read your instructions at agents/orchestrator/orchestrator.md, then read MARKETING-PLAN.md and BRAND-CONTEXT.md, and run today's marketing cycle. Write all outputs to pipeline-runs/$TIMESTAMP/. Today is $TIMESTAMP." \
  --cwd "$MARKETING_DIR"

echo "Marketing cycle complete: $TIMESTAMP"
