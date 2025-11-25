// services/TourService.js
const TourItinerary = require('../models/TourItinerary'); 
const { Op } = require("sequelize");
const ReviewService = require('./ReviewService');
const ReviewRepository = require('../repositories/ReviewRepository');
const { Review, Tour, User } = require('../models');

class TourService {
  constructor(tourRepository) {
    this.repo = tourRepository;
  }

  parseJSON(field) {
    if (!field) return [];
    if (Array.isArray(field)) return field;
    if (typeof field === 'object') return field;
    try {
      return typeof field === 'string' ? JSON.parse(field) : field;
    } catch (error) {
      console.error('Error parseando JSON:', error);
      return [];
    }
  }

  async getAll(query) {
    const filters = {
      isPopular: query.isPopular !== undefined ? query.isPopular === 'true' : undefined,
      country: query.country,
      categoryId: query.categoryId ? parseInt(query.categoryId) : undefined,
      minPrice: query.minPrice ? parseFloat(query.minPrice) : undefined,
      maxPrice: query.maxPrice ? parseFloat(query.maxPrice) : undefined,
      startDate: query.startDate,
      search: query.search
    };

    // 🔥 Si se están solicitando tours populares, actualizar primero
    if (filters.isPopular === true) {
      await this.updatePopularTours();
    }

    return this.repo.findAll(filters);
  }

  async create(data, userId) {
    const required = [
      'title', 
      'shortDescription', 
      'fullDescription', 
      'adultPrice', 
      'duration', 
      'startDate', 
      'endDate', 
      'location', 
      'country', 
      'imageUrl'
    ];
    
    const missingFields = required.filter(field => !data[field]);
    if (missingFields.length > 0) {
      throw new Error(`Faltan campos requeridos: ${missingFields.join(', ')}`);
    }

    const { itineraryDays, ...restData } = data;

    const tourData = {
      title: restData.title,
      shortDescription: restData.shortDescription,
      fullDescription: restData.fullDescription,
      adultPrice: parseFloat(restData.adultPrice) || 0,
      childPrice: restData.childPrice ? parseFloat(restData.childPrice) : null,
      childAgeRange: restData.childAgeRange || null,
      currency: restData.currency || 'MXN',
      reservationDeposit: restData.reservationDeposit ? parseFloat(restData.reservationDeposit) : null,
      duration: restData.duration,
      maxGroupSize: restData.maxGroupSize ? parseInt(restData.maxGroupSize) : null,
      startDate: restData.startDate,
      endDate: restData.endDate,
      paymentDeadline: restData.paymentDeadline || null,
      location: restData.location,
      country: restData.country,
      imageUrl: restData.imageUrl,
      galleryImages: this.parseJSON(restData.galleryImages),
      includes: this.parseJSON(restData.includes),
      exclusions: this.parseJSON(restData.exclusions),
      requirements: this.parseJSON(restData.requirements),
      accommodations: this.parseJSON(restData.accommodations),
      activities: this.parseJSON(restData.activities),
      meetingPoint: restData.meetingPoint || null,
      departureTime: restData.departureTime || null,
      cancellationPolicy: restData.cancellationPolicy || null,
      importantInfo: restData.importantInfo || null,
      disclaimer: restData.disclaimer || null,
      isPopular: false, // 🔥 Siempre false, se calcula automáticamente
      popularOrder: null,
      categoryId: restData.categoryId ? parseInt(restData.categoryId) : null,
      createdBy: userId,
      updatedBy: userId
    };

    try {
      const createdTour = await this.repo.create(tourData);

      if (itineraryDays && Array.isArray(itineraryDays) && itineraryDays.length > 0) {
        const itineraryRecords = itineraryDays.map(day => ({
          tourId: createdTour.tourId,
          dayNumber: day.dayNumber,
          title: day.title,
          description: day.description,
          activities: day.activities || null,
          meals: day.meals || null,
          accommodation: day.accommodation || null
        }));

        await TourItinerary.bulkCreate(itineraryRecords);
      }

      return createdTour;
      
    } catch (error) {
      console.error('Error al crear tour o itinerario:', error);
      throw error;
    }
  }

  async update(id, data, userId) {
    const updateData = { ...data };

    ['includes', 'exclusions', 'requirements', 'accommodations', 'activities', 'galleryImages'].forEach(field => {
      if (updateData[field] !== undefined) {
        updateData[field] = this.parseJSON(updateData[field]);
      }
    });

    // 🔥 No permitir modificación manual de isPopular y popularOrder
    delete updateData.isPopular;
    delete updateData.popularOrder;

    if (updateData.maxGroupSize !== undefined) {
      const mg = parseInt(updateData.maxGroupSize);
      updateData.maxGroupSize = isNaN(mg) ? null : mg;
    }

    updateData.updatedBy = userId;

    return this.repo.update(id, updateData);
  }

  async delete(id, userId) {
    const reviewRepo = new ReviewRepository(Review, Tour, User);
    const reviewService = new ReviewService(reviewRepo);
    await reviewService.hideAllByTour(id, userId);

    const result = await this.repo.delete(id, userId);
    
    // 🔥 Actualizar tours populares después de eliminar
    await this.updatePopularTours();
    
    return result;
  }
  
  async rateTour(tourId, rating) {
    try {
      const tour = await this.repo.Tour.findByPk(tourId);
      if (!tour) {
        throw new Error("Tour no encontrado");
      }

      if (rating < 1 || rating > 5) {
        throw new Error("La calificación debe estar entre 1 y 5");
      }

      const currentRating = tour.rating || 0;
      const currentCount = tour.reviewCount || 0;

      const totalPoints = currentRating * currentCount + rating;
      const newCount = currentCount + 1;
      const newRating = totalPoints / newCount;

      await this.repo.Tour.update(
        {
          rating: parseFloat(newRating.toFixed(2)),
          reviewCount: newCount,
        },
        { where: { tourId } }
      );

      // Actualizar tours populares
      await this.updatePopularTours();

      return {
        tourId,
        averageRating: parseFloat(newRating.toFixed(2)),
        totalRatings: newCount,
      };
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  }

  async updatePopularTours() {
    try {
      // 1. Resetear todos los tours
      await this.repo.Tour.update(
        { isPopular: false, popularOrder: null },
        { where: {} }
      );

      // 2. Obtener top 8 por rating (solo tours activos)
      const topTours = await this.repo.Tour.findAll({
        where: {
          rating: { [Op.ne]: null },
          isActive: true,
          deletedAt: null
        },
        order: [
          ["rating", "DESC"],
          ["reviewCount", "DESC"],
        ],
        limit: 8,
        attributes: ["tourId", "title", "rating", "reviewCount"],
      });

      console.log(
        "🏆 Top 8 tours populares:",
        topTours.map((t, i) => ({
          position: i + 1,
          id: t.tourId,
          title: t.title,
          rating: t.rating,
          reviews: t.reviewCount,
        }))
      );

      // 3. Marcar como populares con su orden
      for (let i = 0; i < topTours.length; i++) {
        await this.repo.Tour.update(
          {
            isPopular: true,
            popularOrder: i + 1,
          },
          { where: { tourId: topTours[i].tourId } }
        );
      }

      console.log(`✅ ${topTours.length} tours marcados como populares`);
      
      return topTours.length;
      
    } catch (error) {
      console.error("❌ Error al actualizar tours populares:", error);
      throw error;
    }
  }
}

module.exports = TourService;