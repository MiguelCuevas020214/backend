const express = require('express');
const router = express.Router();

const { authenticateToken, authorizeAdmin } = require('../../middlewares/auth');

// Controladores admin
const AdminAnalyticController = require('../../controllers/AdminAnalyticController');
const AdminMetricController = require('../../controllers/AdminMetricController');
const HeroSectionController = require('../../controllers/HeroSectionController');
const AboutSectionController = require('../../controllers/AboutSectionController');
const CardController = require('../../controllers/CardController');
const CategoryController = require('../../controllers/CategoryController');
const CompanySettingController = require('../../controllers/CompanySettingController');
const CompanyStatController = require('../../controllers/CompanyStatController');
const CompanyValueController = require('../../controllers/CompanyValueController');
const PaymentMethodController = require('../../controllers/PaymentMethodController');
const TourController = require('../../controllers/TourController');
const TourItineraryController = require('../../controllers/TourItineraryController');

const adminAuth = [authenticateToken, authorizeAdmin];

// Analytics
router.get('/admin/analytics', ...adminAuth, AdminAnalyticController.getAll);
router.get('/admin/admin-metrics', ...adminAuth, AdminMetricController.getAll);

// Helper para registrar CRUD comunes
function registerAdminCRUD(path, controller) {
  router.post(path, ...adminAuth, controller.create);
  router.put(`${path}/:id`, ...adminAuth, controller.update);
  router.delete(`${path}/:id`, ...adminAuth, controller.delete);
}

const adminEntities = [
  ['/hero-sections', HeroSectionController],
  ['/about-sections', AboutSectionController],
  ['/cards', CardController],
  ['/categories', CategoryController],
  ['/company-settings', CompanySettingController],
  ['/company-stats', CompanyStatController],
  ['/company-values', CompanyValueController],
  ['/payment-methods', PaymentMethodController],
  ['/tours', TourController],
  ['/itineraries', TourItineraryController]
];

adminEntities.forEach(([path, controller]) => {
  registerAdminCRUD(path, controller);
});

// Users (solo update y delete via admin)
const UserController = require('../../controllers/UserController');
router.put('/admin/users/:id', ...adminAuth, UserController.update);
router.delete('/admin/users/:id', ...adminAuth, UserController.delete);
router.post('/admin/users', ...adminAuth, UserController.create);

// Métricas de hoy (nuevo)
router.post('/metrics/track-visit', AdminMetricController.incrementVisit);
router.post('/metrics/track-whatsapp', AdminMetricController.incrementWhatsappClick);
router.get('/metrics/today', authenticateToken, AdminMetricController.getTodayMetric);

const TourViewController = require('../../controllers/TourViewController');
router.post('/tour-views/track', TourViewController.trackView);
router.get('/tour-views/stats/:tourId', TourViewController.getTourStats);

router.post('/admin-analytics/generate-stats', AdminAnalyticController.generateStats);
router.get('/admin-analytics/stats/:period', AdminAnalyticController.getStats);

module.exports = router;
