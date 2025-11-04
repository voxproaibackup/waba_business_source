#!/bin/bash

echo "Finding and killing Node.js processes..."

# Kill all node processes except VS Code server
ps aux | grep node | grep -v vscode-server | grep -v grep | awk '{print $2}' | while read pid; do
    echo "Killing Node.js process: $pid"
    kill -9 $pid 2>/dev/null
done

# Kill npm processes
pkill -9 npm 2>/dev/null

echo "Done. Checking remaining processes..."
ps aux | grep -E 'node|npm' | grep -v grep | grep -v vscode-server

echo ""
echo "Memory status after cleanup:"
free -m