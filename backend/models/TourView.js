const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TourView = sequelize.define('TourView', {
    viewId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    tourId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    sessionId: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    viewDuration: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    viewedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'tour_views',
    timestamps: false
});

module.exports = TourView;