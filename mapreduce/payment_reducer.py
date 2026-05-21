#!/usr/bin/env python3
"""Payment Analytics Reducer - Aggregates payment data"""
import sys

current_key = None
current_sum = 0.0
current_count = 0
status_counts = {}

for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    try:
        parts = line.split('\t')
        record_type = parts[0]
        key = parts[1]
        value = float(parts[2])
        status_or_count = parts[3] if len(parts) > 3 else ""
        
        composite_key = f"{record_type}\t{key}"
        
        if composite_key == current_key:
            current_sum += value
            current_count += 1
        else:
            if current_key is not None:
                avg = current_sum / current_count if current_count > 0 else 0
                print(f"{current_key}\t{current_sum:.2f}\t{current_count}\t{avg:.2f}")
            current_key = composite_key
            current_sum = value
            current_count = 1
            
    except Exception:
        continue

if current_key is not None:
    avg = current_sum / current_count if current_count > 0 else 0
    print(f"{current_key}\t{current_sum:.2f}\t{current_count}\t{avg:.2f}")
