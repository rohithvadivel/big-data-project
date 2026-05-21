#!/usr/bin/env python3
"""Sales Revenue Reducer - Aggregates revenue by category and month"""
import sys

current_type = None
current_key = None
current_sum = 0.0
current_count = 0

for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    try:
        parts = line.split('\t')
        record_type = parts[0]
        key = parts[1]
        value = float(parts[2])
        
        composite_key = f"{record_type}\t{key}"
        
        if composite_key == current_key:
            current_sum += value
            current_count += 1
        else:
            if current_key is not None:
                print(f"{current_key}\t{current_sum:.2f}\t{current_count}")
            current_key = composite_key
            current_sum = value
            current_count = 1
            
    except Exception:
        continue

if current_key is not None:
    print(f"{current_key}\t{current_sum:.2f}\t{current_count}")
