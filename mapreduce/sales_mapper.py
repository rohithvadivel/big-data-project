#!/usr/bin/env python3
"""Sales Revenue Mapper - Emits category and monthly revenue data"""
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
        category = get(fields, col_map, 'category', 'Unknown')
        total_amount = get_float(fields, col_map, 'total_amount', 0)
        order_status = get(fields, col_map, 'order_status', '')
        
        if not category or total_amount == 0:
            continue
        
        # Extract year-month from date (try various formats)
        year_month = 'Unknown'
        if order_date:
            # Handle YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY etc.
            date_clean = order_date.split(' ')[0].split('T')[0]
            if '-' in date_clean:
                parts = date_clean.split('-')
                if len(parts[0]) == 4:  # YYYY-MM-DD
                    year_month = f"{parts[0]}-{parts[1]}"
                elif len(parts[2]) == 4:  # DD-MM-YYYY
                    year_month = f"{parts[2]}-{parts[1]}"
            elif '/' in date_clean:
                parts = date_clean.split('/')
                if len(parts[2]) == 4:  # MM/DD/YYYY or DD/MM/YYYY
                    year_month = f"{parts[2]}-{parts[0]}"
                elif len(parts[0]) == 4:  # YYYY/MM/DD
                    year_month = f"{parts[0]}-{parts[1]}"
        
        # Skip cancelled/returned for revenue (only if status column exists)
        if order_status.lower() in ["cancelled", "returned", "canceled"]:
            continue
        
        print(f"CAT\t{category}\t{total_amount}")
        if year_month != 'Unknown':
            print(f"MONTH\t{year_month}\t{total_amount}")
            print(f"CATMONTH\t{category}|{year_month}\t{total_amount}")
        
    except Exception:
        continue
