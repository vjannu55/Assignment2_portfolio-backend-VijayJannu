// server.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const contactRoutes = require('./routes/contact.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

// Middlewares
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(cors());

// Root message (take screenshot of this in browser)
app.get('/', (req, res) => {
  res.send('<h1>Portfolio Backend — Node/Express API is running</h1><p>Use /api/contacts and /api/users</p>');
});

// Routes
app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

// Connect DB and start server
const PORT = process.env.PORT || 3000;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to start server:', err);
});
