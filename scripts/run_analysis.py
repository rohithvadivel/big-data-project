"""
MapReduce Analysis Pipeline Runner
Runs all MapReduce jobs locally using Hadoop Streaming (or local simulation).
Processes e-commerce data and outputs results to JSON for the dashboard.
"""

import os
import sys
import subprocess
import json
import csv
import argparse
from collections import defaultdict

# Paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data", "raw")
OUTPUT_DIR = os.path.join(BASE_DIR, "data", "output")
MAPREDUCE_DIR = os.path.join(BASE_DIR, "mapreduce")
DASHBOARD_DATA_DIR = os.path.join(BASE_DIR, "dashboard", "server", "seed_data")

# MapReduce job definitions
JOBS = [
    {
        "name": "Sales Revenue Analysis",
        "mapper": "sales_mapper.py",
        "reducer": "sales_reducer.py",
        "input": "transactions.csv",
        "output": "sales_output.txt"
    },
    {
        "name": "Customer Behavior Analysis",
        "mapper": "customer_mapper.py",
        "reducer": "customer_reducer.py",
        "input": "transactions.csv",
        "output": "customer_output.txt"
    },
    {
        "name": "Product Performance Analysis",
        "mapper": "product_mapper.py",
        "reducer": "product_reducer.py",
        "input": "transactions.csv",
        "output": "product_output.txt"
    },
    {
        "name": "Geographic Analysis",
        "mapper": "geo_mapper.py",
      






































































































































































































































































































































































































































    
    # Check Hadoop availability
    use_hadoop = check_hadoop()
    mode = "Hadoop Streaming" if use_hadoop else "Local Simulation"
    print(f"🔧 Mode: {mode}")
    
    # Create output directory
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    total_steps = len(JOBS) + 1  # +1 for parsing step
    
    # Run each MapReduce job
    for i, job in enumerate(JOBS, 1):
        print(f"\n{'─' * 50}")
        print(f"  [{i}/{len(JOBS)}] {job['name']}")
        print(f"{'─' * 50}")
        
        write_progress(args.progress, i, total_steps, job['name'], "running")
        
        mapper_path = os.path.join(MAPREDUCE_DIR, job["mapper"])
        reducer_path = os.path.join(MAPREDUCE_DIR, job["reducer"])
        output_path = os.path.join(OUTPUT_DIR, job["output"])
        
        if use_hadoop:
            result_lines = run_hadoop_streaming(mapper_path, reducer_path, input_file, output_path)
        else:
            result_lines = run_local_mapreduce(mapper_path, reducer_path, input_file, output_path)
        
        print(f"  ✓ Output: {result_lines} result records → {job['output']}")
    
    # Parse outputs to JSON for dashboard
    write_progress(args.progress, total_steps, total_steps, "Generating results", "running")
    dashboard_data = parse_output_to_json(OUTPUT_DIR)
    print_summary(dashboard_data)
    
    write_progress(args.progress, total_steps, total_steps, "Complete", "done")
    
    print(f"\n✅ All {len(JOBS)} analysis jobs completed!")
    print(f"   Results: {OUTPUT_DIR}")
    print(f"   Dashboard data ready at: {DASHBOARD_DATA_DIR}")

if __name__ == "__main__":
    main()
