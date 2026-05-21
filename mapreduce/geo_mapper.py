#!/usr/bin/env python3
"""Geographic Analysis Mapper - Analyzes sales by region/city/state"""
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
        
        city = get(fields, col_map, 'city', '')
        state = get(fields, col_map, 'state', '')
        region = get(fields, col_map, 'region', '')
        country = get(fields, col_map, 'country', '')
        total_amount = get_float(fields, col_map, 'total_amount', 0)
        order_status = get(fields, col_map, 'order_status', '')
        
        if total_amount == 0:
            continue
        
        if order_status.lower() in ["cancelled", "returned", "canceled"]:
            continue
        
        # Use whatever geographic fields are available
        has_geo = False
        
        if region:
            print(f"REGION\t{region}\t{total_amount}")
            has_geo = True
        elif country:
            print(f"REGION\t{country}\t{total_amount}")
            has_geo = True
        
        if state:
            print(f"STATE\t{state}\t{total_amount}")
            has_geo = True
        
        if city:
            state_label = state or region or country or 'Unknown'
            print(f"CITY\t{city}|{state_label}\t{total_amount}")
            has_geo = True
        
        # If no geographic columns at all, emit as Unknown
        if not has_geo:
            print(f"REGION\tUnknown\t{total_amount}")
        
    except Exception:
        continue
