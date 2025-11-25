// services/ReviewService.js
const { Review, Tour } = require("../models");

class ReviewService {
  constructor(reviewRepository) {
    this.repo = reviewRepository;
  }

  async getAll(filters) {
    return this.repo.findAll(filters);
  }

  async create(data, userId) {
    const { tourId, rating, title, content } = data;
    let date = data.date;
    if (!date) {
      date = new Date().toISOString().split("T")[0];
    }

    if (!tourId || !rating || !content) {
      throw new Error("Faltan campos requeridos: tourId, rating o content");
    }

    const review = await this.repo.create({
      tourId,
      userId,
      rating,
      title,
      content,
      date,
      verified: false,
      spontaneous: true,
    });

    // Después de crear la reseña recalcular el rating del tour
    await this.updateTourRating(tourId);

    return review;
  }

  async updateTourRating(tourId) {
    try {
      // Obtener todas las reseñas del tour
      const reviews = await Review.findAll({
        where: { tourId },
        attributes: ["rating"],
      });

      if (reviews.length === 0) {
        // Si no hay reseñas, dejar el rating en null o 0
        await Tour.update(
          { rating: null, reviewCount: 0 },
          { where: { tourId } }
        );
        return;
      }

      // Calcular promedio
      const totalRating = reviews.reduce(
        (sum, review) => sum + review.rating,
        0
      );
      const averageRating = parseFloat(
        (totalRating / reviews.length).toFixed(2)
      );

      // Actualizar tour con el nuevo rating
      await Tour.update(
        { rating: averageRating, reviewCount: reviews.length },
        { where: { tourId } }
      );
    } catch (error) {
      console.error("Error al actualizar rating del tour:", error.message);
    }
  }

  async update(id, data) {
    return this.repo.update(id, data);
  }

  async delete(id) {
    return this.repo.delete(id);
  }

  async addReply(id, reply, userId) {
    // Validaciones
    if (!id) {
      throw new Error("ID de review es requerido");
    }

    if (!reply || reply.trim() === "") {
      throw new Error("La respuesta no puede estar vacía");
    }

    if (!userId) {
      throw new Error("ID de usuario es requerido");
    }

    // Preparar datos
    const data = {
      adminReply: reply.trim(),
      repliedAt: new Date(),
      repliedBy: userId,
    };

    try {
      const result = await this.repo.update(id, data);
      return result;
    } catch (error) {
      console.error("Error:", error.message);
      throw error;
    }
  }
  async hideAllByTour(tourId, userId) {
    return await this.repo.Review.update(
      {
        hidden: true,
        adminReply: "Reseña ocultada: el tour fue eliminado",
        repliedAt: new Date(),
        repliedBy: userId,
      },
      { where: { tourId } }
    );
  }
}

module.exports = ReviewService;
