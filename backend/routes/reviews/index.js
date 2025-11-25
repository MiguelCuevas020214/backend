const express = require('express');
const router = express.Router();

const ReviewController = require('../../controllers/ReviewController');
const { jwtService, authenticateToken, authorizeAdmin, authorizeResource } = require('../../middlewares/auth');

// Helper: obtener ownerId de la review para authorizeResource
const getReviewOwnerId = async (req) => {
  const { Review } = require('../../models');
  const review = await Review.findByPk(req.params.id);
  if (!review) throw new Error('Review no encontrado');
  return review.userId;
};

// Autenticación opcional para permitir reseñas anónimas
const optionalAuthenticate = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return next();

    jwtService.verify(token)
      .then(user => { req.user = user; next(); })
      .catch(err => { console.log('Optional auth failed:', err.message); next(); });
  } catch (err) {
    console.log('Optional auth error:', err.message);
    next();
  }
};

// Crear review (permite clientes anónimos)
router.post('/reviews', optionalAuthenticate, ReviewController.create);

// Responder review (solo admin)
router.post('/reviews/:id/reply', authenticateToken, authorizeAdmin, ReviewController.addReply);

// Ocultar/Mostrar review (solo admin)
router.put('/reviews/:id/hide', authenticateToken, authorizeAdmin, ReviewController.hide);
router.put('/reviews/:id/show', authenticateToken, authorizeAdmin, ReviewController.show);

// Update/Delete review (dueño o admin)
router.put('/reviews/:id', authenticateToken, authorizeResource(getReviewOwnerId), ReviewController.update);
router.delete('/reviews/:id', authenticateToken, authorizeResource(getReviewOwnerId), ReviewController.delete);

module.exports = router;
