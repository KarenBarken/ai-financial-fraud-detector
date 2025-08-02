from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd

model = joblib.load("model.joblib")
app = FastAPI()

class Transaction(BaseModel):
    amount: float
    time: float
    location: int
    category: int

@app.post("/predict")
def predict(tx: Transaction):
    df = pd.DataFrame([tx.dict()])
    pred = model.predict(df)[0]
    return {"is_fraud": bool(pred)}
