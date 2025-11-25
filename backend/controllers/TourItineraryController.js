
const BaseController = require('./BaseController');
const BaseCrudService = require('../services/BaseCrudService');
const BaseRepository = require('../repositories/BaseRepository');

const { TourItinerary } = require('../models');

class TourItineraryController extends BaseController {
  constructor() {
    const repositories = new BaseRepository(TourItinerary);
    const service = new BaseCrudService (repositories);
    super(service);
  }

  async getAll(req, res) {
    try {
      const { tourId } = req.params;
      const qTourId = req.query.tourId;
      const filterId = tourId || qTourId;
      if (filterId) {
        const records = await TourItinerary.findAll({ 
          where: { tourId: Number(filterId) },
          order: [['dayNumber','ASC'], ['itineraryId','ASC']]
        });
        return res.json(records);
      }
      const records = await TourItinerary.findAll({ order: [['tourId','ASC'], ['dayNumber','ASC']] });
      return res.json(records);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  async getByTour(req, res) {
    try {
      const { tourId } = req.params;
      if (!tourId) return res.status(400).json({ message: 'tourId requerido' });
      const records = await TourItinerary.findAll({ 
        where: { tourId: Number(tourId) },
        order: [['dayNumber','ASC'], ['itineraryId','ASC']]
      });
      return res.json(records);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new TourItineraryController();
