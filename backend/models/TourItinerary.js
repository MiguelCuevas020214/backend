
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const TourItinerary = sequelize.define('TourItinerary', {
    itineraryId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    tourId: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    dayNumber: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    title: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    description: { 
        type: DataTypes.TEXT, 
        allowNull: false 
    },
    activities: { 
        type: DataTypes.TEXT 
    },
    meals: { 
        type: DataTypes.STRING(255) 
    },
    accommodation: { 
        type: DataTypes.STRING(255) 
    },
    createdAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
    }
}, { 
    tableName: 'tour_itineraries', 
    timestamps: false 
});
module.exports = TourItinerary;
