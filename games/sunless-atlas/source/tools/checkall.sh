#!/bin/bash
# runs the chart checker two at a time: checkall.sh 7 8 9 [mirror]
cd "$(dirname "$0")/.."; m=""; ids=(); for a in "$@"; do [ "$a" = mirror ] && m=mirror || ids+=($a); done
mkdir -p /tmp/chk; printf '%s\n' "${ids[@]}" | xargs -P2 -I{} sh -c "node tools/check.mjs {} $m > /tmp/chk/{}.txt 2>&1"
for i in "${ids[@]}"; do grep -v "missing: none" /tmp/chk/$i.txt | head -60; grep "missing: none" /tmp/chk/$i.txt; done
