#!/usr/bin/env python3
"""Customer Behavior Mapper - Analyzes customer purchase patterns"""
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
        
        customer_id = get(fields, col_map, 'customer_id', '')
        gender = get(fields, col_map, 'gender', 'Unknown')
        age_group = get(fields, col_map, 'age_group', '')
        age = get(fields, col_map, 'age', '')
        total_amount = get_float(fields, col_map, 'total_amount', 0)
        order_status = get(fields, col_map, 'order_status', '')
        loyalty_tier = get(fields, col_map, 'loyalty_tier', 'Unknown')
        
        if total_amount == 0:
            continue
        
        if order_status.lower() in ["cancelled", "returned", "canceled"]:
            continue
        
        # Derive age_group from age if not directly available
        if not age_group and age:
            try:
                age_val = int(float(age))
                if age_val < 25:
                    age_group = '18-24'
                elif age_val < 35:
                    age_group = '25-34'
                elif age_val < 45:
                    age_group = '35-44'
                elif age_val < 55:
                    age_group = '45-54'
                else:
                    age_group = '55+'
            except (ValueError, TypeError):
                age_group = 'Unknown'
        if not age_group:
            age_group = 'Unknown'
        
        # Customer spending
        if customer_id:
            print(f"CUST\t{customer_id}\t{total_amount}")
        # Gender analysis
        print(f"GENDER\t{gender}\t{total_amount}")
        # Age group analysis
        print(f"AGE\t{age_group}\t{total_amount}")
        # Loyalty tier analysis
        print(f"LOYALTY\t{loyalty_tier}\t{total_amount}")
        
    except Exception:
        continue
