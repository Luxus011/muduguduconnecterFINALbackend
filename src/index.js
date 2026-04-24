require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const { sequelize } = require('./database/index');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── CORS ──
// In production, set FRONTEND_URL to your Vercel/Netlify/GitHub Pages URL
const allowedOrigins = process.env.FRONTEND_URL
  ? [process.env.FRONTEND_URL, 'http://localhost:5500', 'http://127.0.0.1:5500']
  : '*';

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

// ── MIDDLEWARE ──
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── HEALTH CHECK (required by Render) ──
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ── API ROUTES ──
app.use('/api/auth',    require('./routes/auth.routes'));
app.use('/api/workers', require('./routes/worker.routes'));
app.use('/api/reviews', require('./routes/review.routes'));
app.use('/api/reports', require('./routes/report.routes'));
app.use('/api/chatbot', require('./routes/chatbot.routes'));

// ── 404 for unknown API routes ──
app.use('/api/*', (req, res) => res.status(404).json({ error: 'Route not found' }));

// ── ERROR HANDLER ──
app.use(require('./middleware/errorHandler'));

// ── START ──
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    await sequelize.sync({ alter: true });
    console.log('✅ Database synced');

    app.listen(PORT, '0.0.0.0', () =>
      console.log(`🚀 MuduguduConnect API running on port ${PORT}`)
    );
  } catch (err) {
    console.error('❌ Startup error:', err);
    process.exit(1);
  }
})();
