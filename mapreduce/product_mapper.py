#!/usr/bin/env python3
"""Product Performance Mapper - Analyzes product sales and ratings"""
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
        
        product_id = get(fields, col_map, 'product_id', '')
        product_name = get(fields, col_map, 'product_name', product_id or 'Unknown')
        category = get(fields, col_map, 'category', 'Unknown')
        subcategory = get(fields, col_map, 'subcategory', 'General')
        brand = get(fields, col_map, 'brand', 'Unknown')
        quantity = get_float(fields, col_map, 'quantity', 1)
        total_amount = get_float(fields, col_map, 'total_amount', 0)
        order_status = get(fields, col_map, 'order_status', '')
        rating = get(fields, col_map, 'rating', '')
        
        if total_amount == 0:
            continue
        
        if order_status.lower() in ["cancelled", "returned", "canceled"]:
            continue
        
        # Product sales
        prod_label = product_id or product_name
        print(f"PROD\t{prod_label}|{product_name}\t{total_amount}\t{quantity}")
        # Brand analysis
        print(f"BRAND\t{brand}\t{total_amount}\t{quantity}")
        # Subcategory analysis
        print(f"SUBCAT\t{category}|{subcategory}\t{total_amount}\t{quantity}")
        # Rating
        if rating:
            try:
                float(rating)
                print(f"RATING\t{category}\t{rating}\t1")
            except ValueError:
                pass
        
    except Exception as e:
        # Debug logging for product mapper failure
        with open(r'c:\Desktop\big\data\product_mapper_error.txt', 'a', encoding='utf-8') as f:
            f.write(f"Error on line: {line[:50]}... Error: {e}\n")
        continue
