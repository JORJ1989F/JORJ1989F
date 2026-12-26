cd /home/claude/st/game && BUILT=$(date -u +%FT%TZ) npx vite build 2>&1 | grep -iE 'error|warn' ; cd ../test
