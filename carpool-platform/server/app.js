const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // allow frontend to send cookies
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'Carpool Server is running successfully! 🚀' });
});

// Import Central API Routes
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);

// Error Middleware (To be implemented)
// const { notFound, errorHandler } = require('./middleware/errorMiddleware');
// app.use(notFound);
// app.use(errorHandler);

module.exports = app;
