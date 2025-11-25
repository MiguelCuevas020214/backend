// services/AdminMetricService.js
const { Op } = require('sequelize');
const AdminMetric = require('../models/AdminMetric');
const VisitEvent = require('../models/VisitEvent'); // ← AÑADIR ESTA IMPORTACIÓN
const sequelize = require('../config/database');

class AdminMetricService {
    constructor() {}

    /**
     * Encuentra o crea la métrica del día y la devuelve.
     * @returns {Promise<AdminMetric>}
     */
    async findOrCreateTodayMetric() {
        try {
            const today = new Date().toISOString().split('T')[0];

            const [metric, created] = await AdminMetric.findOrCreate({
                where: { date: today },
                defaults: { 
                    date: today,
                    totalVisits: 0,
                    whatsappClicks: 0,
                    uniqueVisitors: 0, 
                    avgTimeSeconds: 0
                }
            });

            return metric;
        } catch (error) {
            console.error('❌ Error en findOrCreateTodayMetric:', error);
            throw error;
        }
    }

    /**
     * Incrementa el contador de visitas (Total de visitas al sitio) con control de sesiones.
     * @param {string} sessionId - ID de sesión del usuario
     * @returns {Promise<void>}
     */
    async incrementVisit(sessionId = null) {
        let transaction;
        try {
            transaction = await sequelize.transaction();
            const today = new Date().toISOString().split('T')[0];
            
            // ✅ NUEVO: Verificar si ya hay una visita de esta sesión hoy
            if (sessionId) {
                const existingVisit = await VisitEvent.findOne({
                    where: { 
                        sessionId: sessionId,
                        type: 'page_visit',
                        createdAt: {
                            [Op.gte]: new Date(today + 'T00:00:00.000Z')
                        }
                    },
                    transaction
                });

                if (existingVisit) {
                    await transaction.commit();
                    return; // No incrementar nuevamente
                }

                // ✅ Registrar el evento de visita con sesión
                await VisitEvent.create({
                    sessionId: sessionId,
                    type: 'page_visit',
                    createdAt: new Date()
                }, { transaction });
            }
        
            const [metric, created] = await AdminMetric.findOrCreate({
                where: { date: today },
                defaults: { 
                    date: today,
                    totalVisits: 1,  // ← 1 en creación
                    whatsappClicks: 0,
                    uniqueVisitors: 0, 
                    avgTimeSeconds: 0
                },
                transaction
            });

            if (!created) {
                const result = await AdminMetric.increment('totalVisits', { 
                    by: 1, 
                    where: { date: today },
                    transaction
                });
            }

            await transaction.commit();
        
        } catch (error) {
            if (transaction) await transaction.rollback();
            console.error('🔍 ❌ ERROR en incrementVisit:', error.message);
            console.error('🔍 Stack completo:', error.stack);
            throw error;
        }
    }
   
    /**
     * Incrementa el contador de clics en WhatsApp.
     * @returns {Promise<void>}
     */
    async incrementWhatsappClick() {
        const transaction = await sequelize.transaction();
        
        try {
            const today = new Date().toISOString().split('T')[0];
            
            const [metric, created] = await AdminMetric.findOrCreate({
                where: { date: today },
                defaults: { 
                    date: today,
                    totalVisits: 0,
                    whatsappClicks: 1, // ← Poner 1 directamente
                    uniqueVisitors: 0, 
                    avgTimeSeconds: 0
                },
                transaction
            });

            if (!created) {
                await AdminMetric.increment('whatsappClicks', { 
                    by: 1, 
                    where: { date: today },
                    transaction
                });
            }

            await transaction.commit();
            
        } catch (error) {
            await transaction.rollback();
            console.error('❌ Error en incrementWhatsappClick:', error);
            throw error;
        }
    }

    /**
     * Obtiene la métrica de hoy para mostrarla en el dashboard.
     * @returns {Promise<AdminMetric | null>}
     */
    async getTodayMetric() {
        try {
            const today = new Date().toISOString().split('T')[0];
            return await AdminMetric.findOne({
                where: { date: today }
            });
        } catch (error) {
            console.error('❌ Error en getTodayMetric:', error);
            throw error;
        }
    }
}

module.exports = new AdminMetricService();