// controllers/TourController.js
const BaseController = require('./BaseController');
const TourService = require('../services/TourService');
const TourRepository = require('../repositories/TourRepository');
const { Tour, Category, User } = require('../models');

class TourController extends BaseController {
  constructor() {
    const repo = new TourRepository(Tour, Category, User);
    const service = new TourService(repo);
    super(service);

   
  }

  async getAll(req, res) {
    try {
      
      const tours = await this.service.getAll(req.query);
      res.json(tours);
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }

  async create(req, res) {
    try {
      
      const tour = await this.service.create(req.body, req.user.userId);
      
      res.status(201).json({ 
        success: true,
        message: 'Tour creado exitosamente',
        data: tour 
      });
    } catch (error) {
      console.error('Error:', error);
      console.error('Stack trace:', error.stack);
      
      res.status(400).json({ 
        success: false,
        message: error.message,
        error: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
  }

  async update(req, res) {
    try {
      const tour = await this.service.update(req.params.id, req.body, req.user.userId);
      res.json({ 
        success: true,
        data: tour 
      });
    } catch (error) {
      console.error('Error en update:', error);
      res.status(400).json({ 
        success: false,
        message: error.message 
      });
    }
  }

  async delete(req, res) {
  try {
    // PASA EL USER ID AQUÍ
    await this.service.delete(req.params.id, req.user.userId);
    
    res.json({ 
      success: true,
      message: 'Tour eliminado exitosamente' 
    });
  } catch (error) {
    console.error('Error en delete:', error);
    res.status(400).json({ 
      success: false,
      message: error.message 
    });
  }
}

  async getById(req, res) {
    try {
      const paramId = req.params.tourId || req.params.id;

      const id = parseInt(paramId, 10);

      if (isNaN(id)) {
        return res.status(400).json({ 
          success: false,
          message: 'ID de tour inválido' 
        });
      }

      const tour = await this.service.repo.findById(id);

      if (!tour) {
        console.log('Tour no encontrado:', id);
        return res.status(404).json({ 
          success: false,
          message: 'Tour no encontrado' 
        });
      }

      console.log('Tour encontrado:', tour.tourId);
      res.json({ 
        success: true,
        data: tour 
      });

    } catch (error) {
      console.error('ERROR:', error);
      res.status(500).json({ 
        success: false,
        message: 'Error interno del servidor' 
      });
    }
  }
  
  async rateTour(req, res) {
    try {
      const { tourId } = req.params;
      const { rating } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: 'La calificación debe estar entre 1 y 5'
        });
      }

      const result = await this.service.rateTour(parseInt(tourId), parseInt(rating));

      res.json({
        success: true,
        message: 'Calificación guardada exitosamente',
        data: result
      });

    } catch (error) {
      console.error('Error al calificar tour:', error);
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}


module.exports = new TourController();