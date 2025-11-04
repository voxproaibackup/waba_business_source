#!/bin/bash

# Monitor Node.js memory usage
echo "Monitoring Node.js memory usage..."
echo "======================================"

while true; do
    clear
    echo "Node.js Memory Usage Monitor - $(date)"
    echo "======================================"

    # Get Node.js processes
    ps aux --sort=-rss | grep -E 'node|npm' | grep -v grep | head -10 | awk '{printf "PID: %s | RSS: %sMB | VSZ: %sMB | CMD: %s\n", $2, int($6/1024), int($5/1024), substr($0, index($0,$11))}'

    echo ""
    echo "System Memory:"
    free -m | grep -E 'Mem|Swap'

    echo ""
    echo "Top Memory Consumers:"
    ps aux --sort=-rss | head -5 | awk '{if(NR==1) print; else printf "%-8s %-8s %6s %s\n", $1, $2, int($6/1024)"MB", substr($0, index($0,$11))}'

    sleep 5
done