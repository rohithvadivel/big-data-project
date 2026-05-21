# 🛒 E-Commerce Big Data Analysis Platform

> A comprehensive Big Data analytics platform for e-commerce data using **Apache Hadoop MapReduce** and a **MERN Stack** (MongoDB, Express, React, Node) dashboard.

## 📋 Project Overview

This project demonstrates Big Data processing on 100,000+ e-commerce transaction records. It uses **Apache Hadoop** for distributed MapReduce processing and presents insights through a professional, interactive web dashboard built with the **MERN stack**.

## 🏗️ Architecture

```mermaid
graph LR
    A[Data Gen<br/>Python] --> B[CSV Data]
    B --> C[Hadoop<br/>MapReduce]
    C --> D[Analysis<br/>Results]
    D --> E[Express API<br/>MongoDB]
    E --> F[React<br/>Dashboard]
```

## 📊 Analysis Modules

| Module | Description |
|--------|-------------|
| **Sales Revenue** | Monthly/yearly revenue trends, category-wise breakdown |
| **Customer Behavior** | Purchase frequency, average order value, customer segmentation |
| **Product Performance** | Top-selling products, category analysis, rating distribution |
| **Geographic Analysis** | Region-wise sales, city-level heatmap data |
| **Payment Analytics** | Payment method distribution, transaction success rates |
| **Time-Series** | Peak hours, seasonal trends, daily patterns |

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Apache Hadoop 3.3.6 (Optional for local simulation)

### 1. Generate & Analyze Data
```bash
# 1. Generate 100k records
python data/generate_data.py

# 2. Run MapReduce analysis (runs locally by default if Hadoop not active)
python scripts/run_analysis.py
```

### 2. Start Backend Server
```bash
cd dashboard/server
npm install
node server.js
# Runs on http://localhost:5000
```

### 3. Start Frontend Dashboard
```bash
cd dashboard/client
npm install
npm run dev
# Runs on http://localhost:3000
```

## 📁 Project Structure

```
big/
├── data/                      # Data layer (generator & raw CSVs)
├── mapreduce/                 # Python MapReduce mappers/reducers
├── scripts/                   # Automation & Setup scripts
├── dashboard/                 # MERN Stack Application
│   ├── server/                # Express.js + MongoDB API
│   └── client/                # React + Vite + Chart.js UI
└── README.md
```

## 🛠️ Technologies Used

- **Data Processing**: Apache Hadoop 3.3.6, Python 3 (MapReduce)
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Frontend**: React 18, Vite, Chart.js, CSS3 (Glassmorphism)
- **Architecture**: REST API, JSON Data Pipeline

## 👥 Course Information

- **Course**: Big Data Analysis
- **Project**: E-Commerce Data Analysis using Hadoop MapReduce
