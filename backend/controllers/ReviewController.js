// controllers/ReviewController.js
const BaseController = require('./BaseController');
const ReviewService = require('../services/ReviewService');
const ReviewRepository = require('../repositories/ReviewRepository');
const { Review, Tour, User } = require('../models');

class ReviewController extends BaseController {
  constructor() {
    const repo = new ReviewRepository(Review, Tour, User);
    const service = new ReviewService(repo);
    super(service);
    
    this.addReply = this.addReply.bind(this);
    this.getAll = this.getAll.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
    this.hide = this.hide.bind(this);
    this.show = this.show.bind(this);
  }

  async getAll(req, res) {
    try {
      const { tourId, verified } = req.query;
      const filters = {
        tourId: tourId ? parseInt(tourId) : undefined,
        verified: verified !== undefined ? verified === 'true' : undefined
      };
      const reviews = await this.service.getAll(filters);
      res.json(reviews);
    } catch (error) {
      console.error(error.stack);
      res.status(500).json({ message: error.message });
    }
  }

  async create(req, res) {
    try {
      const userId = req.user && req.user.userId ? req.user.userId : null;
      const review = await this.service.create(req.body, userId);
      res.status(201).json(review);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async update(req, res) {
    return super.update(req, res);
  }

  async delete(req, res) {
    return super.delete(req, res);
  }

  async hide(req, res) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ message: 'ID de review es requerido' });
      }
      const updatedReview = await this.service.update(id, { hidden: true });
      res.json({ success: true, message: 'Review ocultado', review: updatedReview });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ message: 'ID de review es requerido' });
      }
      const updatedReview = await this.service.update(id, { hidden: false });
      res.json({ success: true, message: 'Review mostrado', review: updatedReview });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async addReply(req, res) {

    try {
      const { id } = req.params;
      const { reply } = req.body;

      // Validaciones
      if (!id) {
        console.error('Error: ID de review es requerido');
        return res.status(400).json({ 
          success: false,
          message: 'ID de review es requerido' 
        });
      }

      if (!reply || reply.trim() === '') {
        console.error('Error: La respuesta no puede estar vacía');
        return res.status(400).json({ 
          success: false,
          message: 'La respuesta no puede estar vacía' 
        });
      }

      if (!req.user || !req.user.userId) {
        console.error('Error: Usuario no autenticado');
        return res.status(401).json({ 
          success: false,
          message: 'Usuario no autenticado' 
        });
      }

      const userId = req.user.userId;
      const updatedReview = await this.service.addReply(id, reply, userId);

      res.json({
        success: true,
        message: 'Respuesta agregada correctamente',
        review: updatedReview
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: error.message,
        error: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
  }
}

module.exports = new ReviewController();