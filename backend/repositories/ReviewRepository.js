    // repositories/ReviewRepository.js
    class ReviewRepository {
    constructor(ReviewModel, TourModel, UserModel) {
        this.Review = ReviewModel;
        this.Tour = TourModel;
        this.User = UserModel;
    }

    async findAll(filters = {}) {
        const where = {};
        if (filters.tourId) where.tourId = filters.tourId;
        if (filters.verified !== undefined) where.verified = filters.verified;

        return this.Review.findAll({
        where,
        include: [
            { model: this.Tour, attributes: ['title'] },
            { model: this.User, attributes: ['name'] }
        ],
        order: [['date', 'DESC']]
        });
    }

    async create(reviewData) {
        return this.Review.create(reviewData);
    }

    async delete(id) {
        const deleted = await this.Review.destroy({
        where: { reviewId: id }
        });
        if (!deleted) throw new Error('Reseña no encontrada');
        return true;
    }

    async update(id, data) {
        try {
        const [updated] = await this.Review.update(data, {
            where: { reviewId: id }
        });
        
        if (!updated) {
            throw new Error(`Reseña con ID ${id} no encontrada`);
        }

        const updatedReview = await this.Review.findByPk(id, {
            include: [
            { 
                model: this.Tour, 
                attributes: ['tourId', 'title'] 
            },
            { 
                model: this.User, 
                attributes: ['userId', 'name', 'imageUrl'] 
            }
            ]
        });
        return updatedReview;

        } catch (error) {
        console.error('Review - Error:', error.message);

        throw error;
        }
    }
    }

    module.exports = ReviewRepository;