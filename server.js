const express = require('express');
const { calculateTax } = require('./calculator');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Tax Calculator App</title></head>
      <body style="font-family: Arial; padding: 40px; text-align: center;">
        <h2>Tax Calculator Application</h2>
        <p>Status: Running Successfully on Container / Cloud!</p>
      </body>
    </html>
  `);
});

app.get('/calculate', (req, res) => {
  const amount = parseFloat(req.query.amount) || 0;
  const rate = parseFloat(req.query.rate) || 0;
  const tax = calculateTax(amount, rate);
  res.json({ amount, rate, tax, total: amount + tax });
});

app.listen(PORT, () => {
  console.log(`Tax Calculator app listening on port ${PORT}`);
});