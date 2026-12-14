const express = require('express');
const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'API DevSecOps funcionando correctamente',
    version: '1.0.0'
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    healthy: true,
    timestamp: new Date().toISOString()
  });
});

module.exports = app;
