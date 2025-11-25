
const  sequelize  = require('../config/database');

const User = require('./User');
const Category = require('./Category');
const Tour = require('./Tour');
const TourItinerary = require('./TourItinerary');
const CompanySetting = require('./CompanySetting');
const PaymentMethod = require('./PaymentMethod');
const Review = require('./Review');
const Card = require('./Card');
const CompanyStat = require('./CompanyStat');
const CompanyValue = require('./CompanyValue');
const AboutSection = require('./AboutSection');
const HeroSection = require('./HeroSection');
const AdminMetric = require('./AdminMetric');
const AdminAnalytic = require('./AdminAnalytic');

// Relaciones
Tour.belongsTo(Category, { foreignKey: 'categoryId' });
Tour.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Tour.hasMany(TourItinerary, { foreignKey: 'tourId', as: 'itineraries' });

TourItinerary.belongsTo(Tour, { foreignKey: 'tourId' });

Review.belongsTo(Tour, { foreignKey: 'tourId' });
Review.belongsTo(User, { foreignKey: 'userId' });

const bd = {
  User,
  Category,
  Tour,
  TourItinerary,
  CompanySetting,
  PaymentMethod,
  Review,
  Card,
  CompanyStat,
  CompanyValue,
  AboutSection,
  HeroSection,
  AdminMetric,
  AdminAnalytic,
  sequelize,
  Sequelize: sequelize.constructor
};

module.exports = bd;


