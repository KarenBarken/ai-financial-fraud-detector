import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [form, setForm] = useState({ amount: '', time: '', location: '', category: '' });
  const [result, setResult] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const res = await axios.post('http://localhost:8000/predict', {
      amount: parseFloat(form.amount),
      time: parseFloat(form.time),
      location: parseInt(form.location),
      category: parseInt(form.category),
    });
    setResult(res.data.is_fraud ? "Fraudulent Transaction Detected!" : "Transaction is Legit.");
  };

  return (
    <div>
      <h1>Fraud Detector</h1>
      <input name="amount" onChange={handleChange} placeholder="Amount" />
      <input name="time" onChange={handleChange} placeholder="Time" />
      <input name="location" onChange={handleChange} placeholder="Location" />
      <input name="category" onChange={handleChange} placeholder="Category" />
      <button onClick={handleSubmit}>Predict</button>
      <p>{result}</p>
    </div>
  );
}

export default App;
