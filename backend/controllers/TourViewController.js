const TourView = require('../models/TourView');
const sequelize = require('../config/database');

class TourViewController {
  
  // Registrar una vista a un tour
  async trackView(req, res) {
    try {
      const { tourId, userId, sessionId, viewDuration = 0 } = req.body;
      
      
      const view = await TourView.create({
        tourId,
        userId: userId || null,
        sessionId,
        viewDuration
      });

      res.json({ 
        success: true, 
        message: 'Vista registrada exitosamente',
        viewId: view.viewId 
      });
    } catch (error) {
      console.error('Error en registrar:', error);
      res.status(500).json({ message: error.message });
    }
  }

  // Obtener estadísticas de vistas por tour
  async getTourStats(req, res) {
    try {
      const { tourId } = req.params;
    
      
      const views = await TourView.findAll({
        where: { tourId },
        attributes: [
          'tourId',
          [sequelize.fn('COUNT', 'tourId'), 'totalViews'],
          [sequelize.fn('AVG', 'viewDuration'), 'avgDuration']
        ],
        group: ['tourId']
      });

      const stats = views[0] || { 
        tourId: parseInt(tourId), 
        totalViews: 0, 
        avgDuration: 0 
      };

      res.json(stats);
    } catch (error) {
      console.error('Error obteniendo stats:', error);
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new TourViewController();