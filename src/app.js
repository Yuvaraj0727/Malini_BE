const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./config/db.config');
const authRoutes = require('./routes/auth.routes');
const errorHandler = require('./middlewares/error.middleware');

dotenv.config();
const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);

// Global error handler (must be last)
app.use(errorHandler);

sequelize.sync({ alter: true })
  .then(() => console.log('✅ Database connected'))
  .catch(err => console.error('❌ DB Error:', err));

module.exports = app;
