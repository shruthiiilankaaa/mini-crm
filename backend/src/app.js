const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const env = require('./config/env');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGINS, credentials: true }));
app.use(express.json({ limit: '10kb' }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // how many minutes? use 15
  max: 20,                   // how many requests per window? use 20
  standardHeaders: true,
  legacyHeaders: false,
});

app.get('/', (req, res) => res.json({ ok: true, msg: 'Mini CRM API' }));

app.use('/api/auth', authLimiter, require('./routes/auth'));
app.use('/api/customers', require('./routes/customers'));

app.use(notFound);
app.use(errorHandler);

module.exports = app;