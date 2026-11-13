// Stand-in for api.razorpay.com used by the e2e suite: creates orders and nothing else.
const http = require('node:http');

let n = 0;
http.createServer((req, res) => {
  if (req.url === '/health') return res.end('ok');
  if (req.url === '/v1/orders' && req.method === 'POST') {
    let raw = '';
    req.on('data', (c) => { raw += c; });
    req.on('end', () => {
      const body = JSON.parse(raw);
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ id: `order_E2E${++n}`, amount: body.amount, currency: 'INR' }));
    });
    return;
  }
  res.statusCode = 404;
  res.end();
}).listen(3199, '127.0.0.1');
