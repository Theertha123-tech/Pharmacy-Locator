const express = require('express');
const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
const PORT = 5000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.get('/', (req, res) => {
  res.send('Pharmacy Locator API is running');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'This is a test route', timestamp: new Date() });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});