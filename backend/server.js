require('dotenv').config({ path: './.env' });

const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const sequelize = require('./config/database');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3001;

// CORS Configuration - MUST BE FIRST
const allowedOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : ['http://localhost:4200'];
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      var msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true
}));

// Security Middlewares
app.use(helmet());
app.use(morgan('combined'));

// Rate Limiting
// Global limiter: 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  standardHeaders: true, 
  legacyHeaders: false,
  message: 'Demasiadas peticiones desde esta IP, por favor intente de nuevo en 15 minutos'
});
app.use('/api', limiter);

// Stricter limiter for auth routes
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour window
  max: 7,
  skipSuccessfulRequests: true,
  message: 'Demasiados intentos de inicio de sesión, por favor intente de nuevo en una hora'
});
app.locals.authLimiter = authLimiter;

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas
app.use('/api', routes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Servidor funcionando',
    timestamp: new Date().toISOString()
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('❌ Global Error:', err.stack);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Función de conexión con reintentos
async function connectDatabase(maxAttempts = 10) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`🔌 Conectando a DB... (${attempt}/${maxAttempts})`);
      await sequelize.authenticate();
      console.log('✅ Conexión a DB establecida');
      return;
    } catch (error) {
      console.log(`⏳ Intento ${attempt} fallido. Reintentando...`);
      if (attempt === maxAttempts) throw error;
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

// Iniciar servidor
async function startServer() {
  try {
    await connectDatabase();
    await sequelize.sync();
    console.log('✅ Base de datos sincronizada');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar servidor:', error);
    process.exit(1);
  }
}

process.on('SIGINT', async () => {
  console.log('🛑 Cerrando servidor...');
  await sequelize.close();
  process.exit(0);
});

startServer();