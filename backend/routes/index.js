const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middlewares/auth');
const AuthController = require('../controllers/AuthController');

// Middleware wrapper for auth limiter
const authLimiter = (req, res, next) => {
  const limiter = req.app.locals.authLimiter;
  if (limiter) return limiter(req, res, next);
  next();
};

// Endpoints de autenticación
router.post('/auth/login', authLimiter, AuthController.login);
router.post('/auth/register', authLimiter, AuthController.register);
router.get('/profile', authenticateToken, AuthController.getProfile);

// routes
const publicRoutes = require('./public');
const reviewRoutes = require('./reviews');
const adminRoutes = require('./admin');

router.use('/', publicRoutes);
router.use('/', reviewRoutes);
router.use('/', adminRoutes);

module.exports = router;