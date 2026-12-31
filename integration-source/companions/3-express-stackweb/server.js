const express = require('express');
const { compileContract } = require('../../shared/contract_adapter');
const app = express();
app.use(express.json());
app.get('/healthz', (_q, r) => r.json({ ok: true, companion: 'express-stackweb' }));
app.post('/api/compile', (req, res) => {
  const c = compileContract(req.body?.edition || 'stackweb', req.body?.blocks || [], req.body);
  res.json(c);
});
if (require.main === module) app.listen(4051, '127.0.0.1');
module.exports = { app };
