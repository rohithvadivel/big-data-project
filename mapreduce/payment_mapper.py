#!/usr/bin/env python3
"""Payment Analytics Mapper - Analyzes payment method patterns"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import csv
import io
from column_utils import init_mapper, get, get_float

col_map, lines = init_mapper()

for line in lines:
    line = line.strip()
    if not line:
        continue
    try:
        reader = csv.reader(io.StringIO(line))
        fields = next(reader)
        
        total_amount = get_float(fields, col_map, 'total_amount', 0)
        payment_method = get(fields, col_map, 'payment_method', 'Unknown')
        order_status = get(fields, col_map, 'order_status', 'Unknown')
        device = get(fields, col_map, 'device', 'Unknown')
        
        if total_amount == 0:
            continue
        
        # Payment method distribution (all statuses)
        print(f"PAY\t{payment_method}\t{total_amount}\t{order_status}")
        # Device + payment correlation
        print(f"DEVPAY\t{device}|{payment_method}\t{total_amount}\t{order_status}")
        # Status distribution
        print(f"STATUS\t{order_status}\t{total_amount}\t1")
        
    except Exception:
        continue
