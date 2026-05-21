#!/usr/bin/env python3
"""
Dynamic Column Resolution Utility for MapReduce Mappers.

Reads the CSV header and maps standard column names to actual column indices
using fuzzy alias matching. This enables the pipeline to process any CSV
with reasonably named columns.
"""

import sys
import csv
import io
import re

# Standard column name → list of aliases (all lowercase, underscore-separated)
COLUMN_ALIASES = {
    'transaction_id': [
        'transaction_id', 'trans_id', 'txn_id', 'order_id', 'invoice_id',
        'invoice_no', 'invoiceno'
    ],
    'order_date': [
        'order_date', 'date', 'purchase_date', 'order_timestamp', 'created_at',
        'timestamp', 'invoicedate', 'invoice_date', 'order_purchase_timestamp',
        'trans_date', 'transaction_date', 'sale_date', 'datetime'
    ],
    'customer_id': [
        'customer_id', 'cust_id', 'buyer_id', 'user_id', 'customer_unique_id',
        'customerid', 'client_id', 'shopper_id', 'member_id'
    ],
    'customer_name': [
        'customer_name', 'buyer_name', 'full_name', 'client_name'
    ],
    'gender': [
        'gender', 'sex', 'customer_gender'
    ],
    'age': [
        'age', 'customer_age', 'buyer_age'
    ],
    'age_group': [
        'age_group', 'age_range', 'age_bracket', 'age_band'
    ],
    'city': [
        'city', 'customer_city', 'shipping_city', 'bill_city', 'town'
    ],
    'state': [
     



























































































































































































































    Usage:
        col_map, lines = init_mapper()
        for line in lines:
            ...
    """
    # Force UTF-8 encoding for stdin/stdout to handle any characters (e.g. £ symbol)
    # This is critical for Windows pipes where default encoding might be cp1252
    if hasattr(sys.stdin, 'buffer'):
        sys.stdin = io.TextIOWrapper(sys.stdin.buffer, encoding='utf-8', errors='replace')
    if hasattr(sys.stdout, 'buffer'):
        sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

    stdin_iter = iter(sys.stdin)
    header_line = None
    
    for line in stdin_iter:
        line_stripped = line.strip()
        if not line_stripped:
            continue
        if is_header(line_stripped):
            header_line = line_stripped
            break
        # If first non-empty line is data (no header), return empty col_map
        with open(r'c:\Desktop\big\data\mapper_debug.txt', 'a', encoding='utf-8') as f:
            f.write(f"No header detected. First line: {line_stripped[:50]}...\n")
        return {}, _chain_line(line, stdin_iter)
    
    if header_line is None:
        with open(r'c:\Desktop\big\data\mapper_debug.txt', 'a', encoding='utf-8') as f:
            f.write("Empty input or no header found\n")
        return {}, iter([])
    
    col_map = resolve_columns(header_line)
    with open(r'c:\Desktop\big\data\mapper_debug.txt', 'a', encoding='utf-8') as f:
        f.write(f"Header: {header_line[:100]}...\n")
        f.write(f"Resolved columns: {col_map}\n")
    return col_map, stdin_iter


def _chain_line(first_line, rest):
    """Yield first_line then all lines from rest."""
    yield first_line
    yield from rest
