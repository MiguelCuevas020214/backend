const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Review = sequelize.define('Review', {
    reviewId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    tourId: { 
        type: DataTypes.INTEGER 
    },
    userId: { 
        type: DataTypes.INTEGER 
    },
    userLocation: { 
        type: DataTypes.STRING(255) 
    },
    userReviewsCount: { 
        type: DataTypes.INTEGER,
        defaultValue: 1 
    },
    rating: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    title: { 
        type: DataTypes.STRING(255) 
    },
    content: { 
        type: DataTypes.TEXT, 
        allowNull: false 
    },
    date: { 
        type: DataTypes.DATEONLY, 
        allowNull: false 
    },
    verified: { 
        type: DataTypes.BOOLEAN,
        defaultValue: false 
    },
    spontaneous: { 
        type: DataTypes.BOOLEAN,
        defaultValue: false 
    },
    helpful: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    notHelpful: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    adminReply: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    repliedAt: {
        type: DataTypes.DATE,
        allowNull: true
    },
    repliedBy: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    hidden: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    createdAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
    },
    updatedAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
    }
}, { 
    tableName: 'reviews', 
    timestamps: false 
});

module.exports = Review;