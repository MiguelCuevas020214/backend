// models/VisitEvent.js (ARCHIVO NUEVO)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const VisitEvent = sequelize.define('VisitEvent', {
    eventId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    type: { 
        type: DataTypes.ENUM('page_visit', 'whatsapp_click'),
        allowNull: false
    },
    sessionId: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    tourId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    pageUrl: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    userAgent: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ipAddress: {
        type: DataTypes.STRING(45),
        allowNull: true
    },
    createdAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
    }
}, { 
    tableName: 'visit_events',
    timestamps: false
});

module.exports = VisitEvent;