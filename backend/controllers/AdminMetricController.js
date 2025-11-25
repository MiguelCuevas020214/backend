// controllers/AdminMetricController.js
const BaseController = require('./BaseController');
const AdminMetricService = require('../services/AdminMetricService');

class AdminMetricController extends BaseController {
  constructor() {
    super(AdminMetricService)
    this.incrementVisit = this.incrementVisit.bind(this);
    this.incrementWhatsappClick = this.incrementWhatsappClick.bind(this);
    this.getTodayMetric = this.getTodayMetric.bind(this);
  }

  //Endpoint para obtener el metrica de hoy
  async getTodayMetric(req, res) {
        try {
            const metric = await this.service.getTodayMetric();
            // Si no hay métrica (aún no ha habido visitas), devuelve un objeto con ceros
            res.json(metric || { totalVisits: 0, whatsappClicks: 0, totalToursPublished: 0 }); 
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener métricas: ' + error.message });
        }
    }

    // ✅ MODIFICADO: Ahora recibe sessionId del frontend
    async incrementVisit(req, res) {
        try {
            const sessionId = req.body.sessionId; // ← NUEVO: Recibir sessionId
            await this.service.incrementVisit(sessionId);
            res.status(200).json({ 
                success: true, 
                message: 'Visit tracked successfully' 
            }); 
        } catch (error) {
            res.status(500).json({ 
                success: false,
                message: 'Error al incrementar visita: ' + error.message 
            });
        }
    }

    // ✅ CAMBIADO: De 204 a 200 con respuesta JSON
    async incrementWhatsappClick(req, res) {
        try {
            await this.service.incrementWhatsappClick();
            res.status(200).json({ 
                success: true, 
                message: 'WhatsApp click tracked successfully' 
            });
        } catch (error) {
            res.status(500).json({ 
                success: false,
                message: 'Error al incrementar click de WhatsApp: ' + error.message 
            });
        }
    }
}

module.exports = new AdminMetricController();