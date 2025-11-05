const express = require('express');
const client = require('prom-client');
const fetch = require('node-fetch');
const app = express();
const register = client.register;
client.collectDefaultMetrics({ register });

const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method','route','status']
});
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.005,0.01,0.05,0.1,0.5,1,2,5]
});

app.get('/api/hello', async (req, res) => {
  const end = httpRequestDuration.startTimer();
  try {
    await new Promise(r => setTimeout(r, Math.random()*200));
    res.json({ msg: 'hello world' });
    httpRequestCounter.inc({ method: 'GET', route: '/api/hello', status: 200 });
    end({ method: 'GET', route: '/api/hello', status: 200 });
  } catch (err) {
    res.status(500).send('error');
    httpRequestCounter.inc({ method: 'GET', route: '/api/hello', status: 500 });
    end({ method: 'GET', route: '/api/hello', status: 500 });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.get('/api/prometheus-query', async (req, res) => {
  const { query } = req.query;
  if(!query) return res.status(400).send('query required');
  const prometheusUrl = process.env.PROM_URL || 'http://prometheus:9090';
  const resp = await fetch(`${prometheusUrl}/api/v1/query?query=${encodeURIComponent(query)}`);
  const data = await resp.json();
  res.json(data);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Backend listening on ${port}`));