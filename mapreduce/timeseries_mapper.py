#!/usr/bin/env python3
"""Time Series Mapper - Analyzes temporal patterns in sales"""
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
        
        order_date = get(fields, col_map, 'order_date', '')
        total_amount = get_float(fields, col_map, 'total_amount', 0)
        order_status = get(fields, col_map, 'order_status', '')
        
        if total_amount == 0 or not order_date:
            continue
        
        if order_status.lower() in ["cancelled", "returned", "canceled"]:
            continue
        
        # Parse date - handle various formats
        date_clean = order_date.split(' ')[0].split('T')[0]
        time_part = ''
        if ' ' in order_date:
            time_part = order_date.split(' ')[1]
        elif 'T' in order_date:
            time_part = order_date.split('T')[1]
        
        hour = '00'
        if time_part:
            hour = time_part.split(':')[0]
        
        # Parse date components
        year, month = '', ''
        if '-' in date_clean:
            parts = date_clean.split('-')
            if len(parts[0]) == 4:  # YYYY-MM-DD
                year, month = parts[0], parts[1]
            elif len(parts) >= 3 and len(parts[2]) == 4:  # DD-MM-YYYY
                year, month = parts[2], parts[1]
        elif '/' in date_clean:
            parts = date_clean.split('/')
            if len(parts) >= 3:
                if len(parts[2]) == 4:  # MM/DD/YYYY or DD/MM/YYYY
                    year, month = parts[2], parts[0]
                elif len(parts[0]) == 4:  # YYYY/MM/DD
                    year, month = parts[0], parts[1]
        
        if not year or not month:
            continue
        
        try:
            month_int = int(month)
            quarter = f"Q{((month_int - 1) // 3) + 1}"
        except ValueError:
            quarter = "Q1"
        
        # Hourly distribution
        print(f"HOUR\t{hour}\t{total_amount}")
        # Daily pattern
        print(f"DATE\t{date_clean}\t{total_amount}")
        # Quarterly
        print(f"QUARTER\t{year}_{quarter}\t{total_amount}")
        
    except Exception:
        continue
