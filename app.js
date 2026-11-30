const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello from CI/CD!'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/about', (req, res) => res.send('About page'));

module.exports = app;