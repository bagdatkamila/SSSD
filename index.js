const express = require('express');
const fs = require('fs');
const path = require('path');
require('dotenv').config(); // for local dev only
const app = express();
app.use(express.json());

// const API_KEY = "api_key_1";
// Use env var instead of hardcoded secret
const API_KEY = process.env.API_KEY || null;

// const config = require('./config.json');
// Load non-secret example config
let config = {};
try {
  config = require('./config.example.json');
} catch (e) {
  config = {};
}

function logError(err) {
  const logLine = `[${new Date().toISOString()}] ${err.stack || err}\n`;
  fs.appendFileSync(path.join(__dirname, 'server.log'), logLine);
}

app.get('/', (req, res) => {
  res.send({ message: "Hello" });
});

app.post('/pay', (req, res) => {
  if (!API_KEY) {
    // if API key not configured, reject without leaking info
    return res.status(500).json({ message: "Server not configured" });
  }
  if (req.body.apiKey !== API_KEY) {
    // Log details server-side, but return a neutral message to client
    const err = new Error("Invalid API key attempt");
    logError(err);
    return res.status(401).json({ message: "Unauthorized" });
  }
  res.json({ status: 'ok' });
});

app.get('/crash', (req, res, next) => {
  next(new Error("Simulated crash"));
});

// Safe error handler
app.use((err, req, res, next) => {
  logError(err);
  res.status(500).json({ message: "Internal server error" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening ${port}`));
