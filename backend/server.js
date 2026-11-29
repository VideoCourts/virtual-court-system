require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/health', (req, res) => {
    res.json({ status: 'operational', platform: 'VideoCourts', version: '1.0.0', agents: 'C25 Swarm Active' });
});

app.get('/api/cases/search', (req, res) => {
    res.json({ success: true, data: [{ id: 'CR-2024-1087', title: 'State v. Dalton', status: 'Pending' }] });
});

app.post('/api/hearings/request', (req, res) => {
    res.json({ success: true, message: 'Virtual appearance request submitted. $1.99 fee charged.' });
});
const { execFile } = require('child_process');

function notifyWillConnect(res, endpoint, extra = {}) {
  if (process.env.TERMUX_TOAST === '1') {
    execFile('termux-toast', [`${endpoint} - will connect to api`], () => {});
  }
  return res.status(200).json({
    ok: true,
    connected: false,
    endpoint,
    status: 'will connect to api',
    message: `${endpoint} - will connect to api`,
    ...extra
  });
}

const pendingRoutes = [
  ['post', '/api/efile'],
  ['post', '/api/esign'],
  ['get', '/api/calendar'],
  ['post', '/api/calendar'],
  ['post', '/api/appearance/request'],
  ['get', '/api/pilot/info'],
  ['get', '/api/docs/pilot-pdf'],
  ['post', '/api/docs/upload'],
  ['get', '/api/docs/download'],
  ['get', '/api/courts/query'],
  ['get', '/api/sessions'],
  ['post', '/api/sessions'],
  ['post', '/api/bail/post'],
  ['post', '/api/mocktrial/run'],
  ['post', '/api/ai/chat'],
  ['post', '/api/identity/check'],
  ['get', '/api/totalrecall'],
  ['post', '/api/video/signal'],
  ['get', '/api/video/room'],
  ['get', '/api/jurisdiction/rules'],
  ['post', '/api/jurisdiction/rules'],
  ['post', '/api/onboarding/complete'],
  ['get', '/api/dockets/track'],
  ['get', '/api/licenses'],
  ['post', '/api/licenses'],
  ['get', '/api/billing'],
  ['post', '/api/billing']
];

for (const [method, routePath] of pendingRoutes) {
  app[method](routePath, (req, res) => {
    return notifyWillConnect(res, routePath, {
      method: req.method,
      query: req.query || {},
      body: req.body || {}
    });
  });
}


function localRouteHandler(endpoint, req = {}) {
  return {
    ok: true,
    source: 'local-handler',
    endpoint,
    method: req.method || 'GET',
    query: req.query || {},
    body: req.body || {},
    timestamp: new Date().toISOString()
  };
}

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => console.log(` VideoCourts Sovereign Backend running on port ${PORT}`));
