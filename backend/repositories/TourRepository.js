// repositories/TourRepository.js
const { Op } = require('sequelize');
const TourItinerary = require('../models/TourItinerary');

class TourRepository {
  constructor(TourModel, CategoryModel, UserModel) {
    this.Tour = TourModel;
    this.Category = CategoryModel;
    this.User = UserModel;
  }

  getActiveWhere() {
    return { isActive: true, deletedAt: null };
  }

  async findAll(filters = {}) {
    const where = { ...this.getActiveWhere() };

    if (filters.isPopular !== undefined) where.isPopular = filters.isPopular;
    if (filters.country) where.country = filters.country;
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.minPrice || filters.maxPrice) {
      where.adultPrice = {};
      if (filters.minPrice) where.adultPrice[Op.gte] = filters.minPrice;
      if (filters.maxPrice) where.adultPrice[Op.lte] = filters.maxPrice;
    }
    if (filters.startDate) where.startDate = { [Op.gte]: filters.startDate };
    if (filters.search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${filters.search}%` } },
        { shortDescription: { [Op.like]: `%${filters.search}%` } }
      ];
    }

    const tours = await this.Tour.findAll({
      where,
      include: [
        { model: this.Category, attributes: ['name'] },
        { model: this.User, as: 'creator', attributes: ['name'] }
      ],
      order: [['isPopular', 'DESC'], ['popularOrder', 'ASC'], ['startDate', 'ASC']]
    });

    const toursWithItineraries = await Promise.all(
      tours.map(async (tour) => {
        const itineraries = await TourItinerary.findAll({
          where: { tourId: tour.tourId },
          order: [['dayNumber', 'ASC']],
        });

        const tourData = tour.toJSON();
        tourData.itineraries = itineraries;
        return tourData;
      })
    );

    return toursWithItineraries;
  }

  async findById(id) {
    const tour = await this.Tour.findOne({
      where: {
        tourId: id,
        ...this.getActiveWhere()
      },
      include: [
        { model: this.Category, attributes: ['categoryId', 'name'] },
        { model: this.User, as: 'creator', attributes: ['userId', 'name'] }
      ]
    });

    if (!tour) return null;

    const itineraries = await TourItinerary.findAll({
      where: { tourId: id },
      order: [['dayNumber', 'ASC']]
    });

    const tourData = tour.toJSON();
    tourData.itineraries = itineraries;
    return tourData;
  }

  async create(tourData) {
    return this.Tour.create(tourData);
  }

  async update(id, data) {
    const [updated] = await this.Tour.update(data, {
      where: { tourId: id }
    });
    if (!updated) throw new Error('Tour no encontrado');
    return this.Tour.findByPk(id);
  }

  //Borrar tour
  async delete(id, userId) {
    const result = await this.Tour.update(
      {
        isActive: false,
        deletedAt: new Date(),
        deletedBy: userId || null
      },
      {
        where: {
          tourId: id,
          ...this.getActiveWhere()
        }
      }
    );

    if (result[0] === 0) {
      throw new Error('Tour no encontrado o ya fue eliminado');
    }

    return true;
  }


  async hardDelete(id) {
    return await this.Tour.destroy({ where: { tourId: id } });
  }
}

module.exports = TourRepository;