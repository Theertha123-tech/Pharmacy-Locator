require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const pharmacyRoutes = require('./routes/pharmacyRoutes');
const AppError = require('./utils/AppError');
const errorHandler = require('./middleware/errorHandler');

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

app.use('/api/pharmacies', pharmacyRoutes);

// Catch any request that didn't match a route above
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// Centralized error handler — must be the LAST app.use()
app.use(errorHandler);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});