const express = require('express');
const router = express.Router();

// Controladores públicos
const AboutSectionController = require('../../controllers/AboutSectionController');
const AdminAnalyticController = require('../../controllers/AdminAnalyticController');
const AdminMetricController = require('../../controllers/AdminMetricController');
const CardController = require('../../controllers/CardController');
const CategoryController = require('../../controllers/CategoryController');
const CompanySettingController = require('../../controllers/CompanySettingController');
const CompanyStatController = require('../../controllers/CompanyStatController');
const CompanyValueController = require('../../controllers/CompanyValueController');
const HeroSectionController = require('../../controllers/HeroSectionController');
const PaymentMethodController = require('../../controllers/PaymentMethodController');
const TourController = require('../../controllers/TourController');
const TourItineraryController = require('../../controllers/TourItineraryController');
const UserController = require('../../controllers/UserController');
const ReviewController = require('../../controllers/ReviewController');

// Rutas públicas GET (contenido y lectura)
const publicRoutes = {
  '/hero-sections': HeroSectionController,
  '/about-sections': AboutSectionController,
  '/cards': CardController,
  '/categories': CategoryController,
  '/company-settings': CompanySettingController,
  '/company-stats': CompanyStatController,
  '/company-values': CompanyValueController,
  '/payment-methods': PaymentMethodController,
  '/tours': TourController,
  '/users': UserController,
  '/reviews': ReviewController
};

Object.entries(publicRoutes).forEach(([path, controller]) => {
  router.get(path, controller.getAll);
  if (path === '/tours' || path === '/users') {
    router.get(`${path}/:id`, controller.getById);
  }
});

// Rutas específicas de tours
router.get('/tours/:tourId/itineraries', TourItineraryController.getByTour);
router.get('/tours/:tourId/reviews', ReviewController.getAll);
router.get('/itineraries/:id', TourItineraryController.getById);
router.post('/tours/:tourId/rate', TourController.rateTour.bind(TourController));

module.exports = router;
