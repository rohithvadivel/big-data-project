"""
E-Commerce Dataset Generator
Generates realistic e-commerce transaction data for Big Data analysis.
Produces 500,000+ transaction records with realistic patterns.
"""

import csv
import random
import os
import sys
import argparse
from datetime import datetime, timedelta

# Seed for reproducibility
random.seed(42)

# ============== Configuration ==============
NUM_TRANSACTIONS = 500000
NUM_CUSTOMERS = 40000
NUM_PRODUCTS = 2500
OUTPUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "raw")

# ============== Reference Data ==============
CATEGORIES = [
    "Electronics", "Clothing", "Home & Kitchen", "Books", "Sports & Outdoors",
    "Beauty & Personal Care", "Toys & Games", "Automotive", "Health & Wellness",
    "Food & Grocery", "Jewelry", "Office Supplies"
]

SUBCATEGORIES = {
    "Electronics": ["Smartphones", "Laptops", "Headphones", "Tablets", "Cameras", "Smart Watches", "Speakers"],
    "Clothing": ["Men's Wear", "Women's Wear", "Kids", "Footwear", "Accessories", "Ethnic Wear"],
    "Home & Kitchen": ["Furniture", "Cookware", "Decor", "Bedding", "Appliances", "Storage"],
    "Books": ["Fiction", "Non-Fiction", "Academic", "Comics", "Self-Help", "Technology"],
    "Sports & Outdoors": ["Fitness", "Cycling", "Cricket", "Football", "Camping", "Yoga"],
    "Beauty & Personal Care": ["Skincare", "Haircare", "Makeup", "Fragrance", "Men's Grooming"],
    "Toys & Games": ["Board Games", "Action Figures", "Ed

























































































































































































































































            import json
            with open(args.progress, 'w') as f:
                json.dump({"stage": stage, "percent": pct}, f)
        print(f"  [{pct}%] {stage}")
    
    print("=" * 60)
    print("  E-Commerce Data Generator")
    print(f"  Target: {NUM_TRANSACTIONS:,} transactions")
    print("=" * 60)
    
    write_progress("Generating product catalog...", 10)
    products = generate_products()
    save_to_csv(products, "products.csv", 
                ["product_id", "product_name", "category", "subcategory", "brand", "base_price", "rating"])
    
    write_progress("Generating customer profiles...", 20)
    customers = generate_customers()
    save_to_csv(customers, "customers.csv",
                ["customer_id", "customer_name", "gender", "age_group", "city", "state", "region", "loyalty_tier"])
    
    write_progress("Generating transactions...", 30)
    transactions = generate_transactions(customers, products)
    save_to_csv(transactions, "transactions.csv",
                ["transaction_id", "order_date", "customer_id", "customer_name", "gender", "age_group",
                 "city", "state", "region", "product_id", "product_name", "category", "subcategory",
                 "brand", "quantity", "unit_price", "discount_pct", "discount_amount", "total_amount",
                 "payment_method", "order_status", "device", "rating", "loyalty_tier"])
    
    write_progress("Complete!", 100)
    print(f"\n✅ Data generation complete!")
    print(f"   Total transactions: {NUM_TRANSACTIONS:,}")
    print(f"   Total products: {NUM_PRODUCTS:,}")
    print(f"   Total customers: {NUM_CUSTOMERS:,}")
    print(f"   Output directory: {output_dir}")

if __name__ == "__main__":
    main()
