#!/usr/bin/env python3
"""Product Performance Reducer - Aggregates product metrics"""
import sys

current_key = None
current_sum = 0.0
current_qty = 0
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
        qty = int(parts[3]) if len(parts) > 3 else 1
        
        composite_key = f"{record_type}\t{key}"
        
        if composite_key == current_key:
            current_sum += value
            current_qty += qty
            current_count += 1
        else:
            if current_key is not None:
                print(f"{current_key}\t{current_sum:.2f}\t{current_qty}\t{current_count}")
            current_key = composite_key
            current_sum = value
            current_qty = qty
            current_count = 1
            
    except Exception:
        continue

if current_key is not None:
    print(f"{current_key}\t{current_sum:.2f}\t{current_qty}\t{current_count}")
