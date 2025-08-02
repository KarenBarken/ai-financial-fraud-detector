import pandas as pd
import lightgbm as lgb
import joblib

# Load and prepare data
df = pd.read_csv('transactions.csv')
X = df.drop(['is_fraud'], axis=1)
y = df['is_fraud']

# Train LightGBM
model = lgb.LGBMClassifier()
model.fit(X, y)

# Save model
joblib.dump(model, 'model.joblib')
