// controllers/AdminAnalyticController.js
const BaseController = require("./BaseController");
const BaseCrudService = require("../services/BaseCrudService");
const BaseRepository = require("../repositories/BaseRepository");
const { AdminAnalytic } = require("../models");
const TourView = require("../models/TourView");
const Tour = require("../models/Tour");
const sequelize = require("../config/database");
const AdminMetric = require("../models/AdminMetric");


class AdminAnalyticController extends BaseController {
  constructor() {
    super(new BaseCrudService(new BaseRepository(AdminAnalytic)));
  }

  // Método para generar estadísticas
  async generateStats(req, res) {
    try {
      const { period = "day" } = req.body;
      console.log("📊 Generando estadísticas para periodo:", period);

      const latestMetric = await AdminMetric.findOne({
        order: [["date", "DESC"]],
      });

      const tourStats = await TourView.findAll({
        attributes: [
          "tourId",
          [sequelize.fn("COUNT", sequelize.col("tourId")), "viewCount"],
          [sequelize.fn("AVG", sequelize.col("viewDuration")), "avgDuration"],
        ],
        group: ["tourId"],
        order: [[sequelize.fn("COUNT", sequelize.col("tourId")), "DESC"]],
      });

      let mostVisitedTour = { name: "Ninguno", views: 0 };
      let totalTourViews = 0;

      if (tourStats.length > 0) {
        const topTour = tourStats[0];
        const tour = await Tour.findByPk(topTour.tourId);
        mostVisitedTour = {
          name: tour ? tour.title : "Tour no encontrado",
          views: parseInt(topTour.dataValues.viewCount),
        };

        totalTourViews = tourStats.reduce(
          (sum, stat) => sum + parseInt(stat.dataValues.viewCount),
          0
        );
      }

      const averageViewsPerTour =
        tourStats.length > 0 ? totalTourViews / tourStats.length : 0;

      const leastVisitedTours = tourStats.slice(-5).map((stat) => ({
        tourId: stat.tourId,
        views: parseInt(stat.dataValues.viewCount),
      }));

      const statsData = {
        totalVisits: latestMetric?.totalVisits || 0,
        uniqueVisitors: latestMetric?.uniqueVisitors || 0,
        avgTimeSeconds: latestMetric?.avgTimeSeconds || 0,
        mostVisitedTourName: mostVisitedTour.name,
        mostVisitedTourViews: mostVisitedTour.views,
        averageViewsPerTour: Math.round(averageViewsPerTour),
        whatsappClickRatePercent: latestMetric
          ? (latestMetric.whatsappClicks / latestMetric.totalVisits) * 100
          : 0,
        averageDwellPerTourSeconds:
          tourStats.length > 0
            ? tourStats.reduce(
                (sum, stat) =>
                  sum + parseFloat(stat.dataValues.avgDuration || 0),
                0
              ) / tourStats.length
            : 0,
        leastVisitedTours: JSON.stringify(leastVisitedTours),
      };

      const savedStats = await AdminAnalytic.create(statsData);

      console.log(
        "✅ Estadísticas generadas exitosamente:",
        savedStats.analyticsId
      );

      res.json({
        success: true,
        message: "Estadísticas generadas exitosamente",
        data: savedStats,
      });
    } catch (error) {
      console.error("❌ Error generando estadísticas:", error);
      res.status(500).json({ message: error.message });
    }
  }

  async getStats(req, res) {
    try {
      const { period } = req.params;

      console.log("📊 Obteniendo estadísticas en tiempo real para:", period);

      const AdminMetric = require("../models/AdminMetric");
      const latestMetric = await AdminMetric.findOne({
        order: [["date", "DESC"]],
      });

      const TourView = require("../models/TourView");
      const Tour = require("../models/Tour");
      const sequelize = require("../config/database");

      // ← CONSULTA CORREGIDA - Excluir viewDuration = 0 del promedio
      const tourStats = await TourView.findAll({
        attributes: [
          "tourId",
          [sequelize.fn("COUNT", "tourId"), "viewCount"],
          [
            sequelize.fn(
              "AVG",
              sequelize.literal(
                "CASE WHEN viewDuration > 0 THEN viewDuration ELSE NULL END"
              )
            ),
            "avgDuration",
          ],
        ],
        group: ["tourId"],
        order: [[sequelize.fn("COUNT", "tourId"), "DESC"]],
      });

      console.log(
        "🔍 DEBUG - Raw tourStats:",
        JSON.stringify(tourStats, null, 2)
      );
      console.log("🔍 DEBUG - tourStats length:", tourStats.length);

      // ← NUEVO: Calcular visitantes únicos basado en sessionIds únicos
      const uniqueSessionCount = await TourView.count({
        distinct: true,
        col: "sessionId",
      });

      let mostVisitedTour = { name: "Ninguno", views: 0 };
      let totalTourViews = 0;

      if (tourStats.length > 0) {
        const topTour = tourStats[0];
        const tour = await Tour.findByPk(topTour.tourId);
        mostVisitedTour = {
          name: tour ? tour.title : "Tour no encontrado",
          views: topTour.dataValues.viewCount,
        };
        totalTourViews = tourStats.reduce(
          (sum, stat) => sum + parseInt(stat.dataValues.viewCount),
          0
        );
      }

      const averageViewsPerTour =
        tourStats.length > 0 ? totalTourViews / tourStats.length : 0;

      const leastVisitedTours = tourStats.slice(-5).map((stat) => ({
        tourId: stat.tourId,
        views: stat.dataValues.viewCount,
      }));

      // Cálculo del promedio de duración (excluyendo ceros)
      let avgDwellSum = 0;
      let avgDwellCount = 0;

      if (tourStats.length > 0) {
        tourStats.forEach((stat) => {
          const avgDuration = parseFloat(stat.dataValues.avgDuration);
          console.log(
            `🔍 DEBUG - tourId: ${
              stat.tourId
            }, avgDuration: ${avgDuration}, type: ${typeof avgDuration}`
          );

          if (!isNaN(avgDuration) && avgDuration > 0) {
            avgDwellSum += avgDuration;
            avgDwellCount++;
          }
        });
      }

      const averageDwellCalculated =
        avgDwellCount > 0 ? avgDwellSum / avgDwellCount : 0;

      console.log("🔍 DEBUG - Cálculo final:", {
        avgDwellSum,
        avgDwellCount,
        averageDwellCalculated,
      });

      const realTimeStats = {
        totalVisits: latestMetric ? latestMetric.totalVisits : 0,
        uniqueVisitors: uniqueSessionCount, // ← CAMBIO APLICADO: sessionIds únicos
        avgTimeSeconds: averageDwellCalculated, // ← CAMBIO APLICADO: proxy de tiempo
        mostVisitedTourName: mostVisitedTour.name,
        mostVisitedTourViews: mostVisitedTour.views,
        averageViewsPerTour: Math.round(averageViewsPerTour),
        whatsappClickRatePercent: latestMetric
          ? (latestMetric.whatsappClicks / latestMetric.totalVisits) * 100
          : 0,
        averageDwellPerTourSeconds: averageDwellCalculated,
        leastVisitedTours: JSON.stringify(leastVisitedTours),
        realTime: true,
        lastUpdated: new Date(),
      };

      console.log(
        "✅ Estadísticas en tiempo real generadas. Visitas:",
        realTimeStats.totalVisits
      );
      console.log("✅ Visitantes únicos:", realTimeStats.uniqueVisitors);
      console.log(
        "✅ Duración promedio calculada:",
        realTimeStats.averageDwellPerTourSeconds
      );

      res.json(realTimeStats);
    } catch (error) {
      console.error("❌ Error obteniendo estadísticas en tiempo real:", error);
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new AdminAnalyticController();
