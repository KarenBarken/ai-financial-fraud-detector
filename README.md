# AI Financial Fraud Detector 💸🤖

A full-stack machine learning pipeline for detecting fraudulent financial transactions. Includes preprocessing, feature engineering, training using LightGBM, a FastAPI service for real-time predictions, and a React dashboard for monitoring.

## Features

- End-to-end ML pipeline for tabular data
- LightGBM model trained with custom features
- FastAPI backend serving fraud predictions
- React frontend dashboard with charts and alerts
- SQLite storage for transaction logging

## Quickstart

1. Train the model:
```bash
python train.py
```

2. Start backend API:
```bash
uvicorn api:app --reload
```

3. Run frontend dashboard:
```bash
cd frontend && npm install && npm start
```
