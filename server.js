require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const analyzeRoutes = require('./routes/analyzeRoutes');
const historyRoutes = require('./routes/historyRoutes');
const clerkAuth = require('./middleware/clerkAuth');
const { verifyHuggingFaceConnectivity } = require('./services/huggingFaceService');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan('dev'));

connectDB();

app.get('/', (req, res) => {
  res.send({ name: 'PrepLens API', status: 'running' });
});

function renderStatusBadge(statusText, color) {
  const escaped = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="110" height="20" role="img" aria-label="PrepLens API: ${escaped(statusText)}">
  <title>PrepLens API: ${escaped(statusText)}</title>
  <rect width="110" height="20" fill="#555" />
  <rect x="60" width="50" height="20" fill="${color}" />
  <rect rx="3" width="110" height="20" fill="transparent" />
  <g fill="#fff" text-anchor="middle" font-family="Verdana" font-size="110">
    <text x="30" y="140" transform="scale(0.1)" fill="#fff">PrepLens</text>
    <text x="85" y="140" transform="scale(0.1)" fill="#fff">${escaped(statusText)}</text>
  </g>
</svg>`;
}

app.get('/health', async (req, res) => {
  const hfHealth = await verifyHuggingFaceConnectivity();
  const dbReadyState = mongoose.connection.readyState;
  const dbStatus = {
    connected: dbReadyState === 1,
    readyState: dbReadyState,
    states: {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    },
    state: mongoose.connection.readyState === 1 ? 'connected' : (mongoose.connection.readyState === 2 ? 'connecting' : (mongoose.connection.readyState === 3 ? 'disconnecting' : 'disconnected')),
  };

  const result = {
    success: hfHealth.ok && dbStatus.connected,
    message: hfHealth.ok && dbStatus.connected ? 'All services are healthy' : 'One or more services are degraded',
    services: {
      database: dbStatus,
      huggingFace: hfHealth,
    },
  };

  return res.status(result.success ? 200 : 503).json(result);
});

app.get('/status.svg', async (req, res) => {
  const hfHealth = await verifyHuggingFaceConnectivity();
  const dbReadyState = mongoose.connection.readyState;
  const ok = hfHealth.ok && dbReadyState === 1;
  const badge = renderStatusBadge(ok ? 'OK' : 'DOWN', ok ? '#4c1' : '#e05d44');

  res.setHeader('Content-Type', 'image/svg+xml;charset=utf-8');
  res.send(badge);
});

app.use('/api/analyze', clerkAuth, analyzeRoutes);
app.use('/api/history', clerkAuth, historyRoutes);

app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, async () => {
  console.log(`PrepLens backend running on port ${PORT}`);

  try {
    const health = await verifyHuggingFaceConnectivity();
    if (health.ok) {
      console.log('[Health] Hugging Face reachable:', health.selected, 'message:', health.message);
    } else {
      console.warn('[Health] Hugging Face connectivity warning:', health.message, health.error);
    }
  } catch (err) {
    console.error('[Health] Unexpected error during Hugging Face startup check:', err);
  }
});