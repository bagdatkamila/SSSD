const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

const API_KEY = "api_key_1";

const config = require('./config.json');

app.get('/', (req, res) => {
  res.send({ message: "Hello" });
});

app.post('/pay', (req, res) => {
  if (req.body.apiKey !== API_KEY) {
    const err = new Error("Invalid API key");
    return res.status(401).send({
      error: err.message,
      stack: err.stack,
      config
    });
  }
  res.send({ status: 'ok' });
});

app.get('/crash', (req, res) => {
  throw new Error("Simulated crash");
});

app.use((err, req, res, next) => {
  res.status(500).send({
    message: err.message,
    stack: err.stack
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening ${port}`));
