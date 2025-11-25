
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const AdminMetric = sequelize.define('AdminMetric', {
    metricId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },

    //Fecha de métrica
    date: {
        type: DataTypes.DATEONLY, // Solo fecha (YYYY-MM-DD)
        allowNull: false,
        unique: true // Asegura que solo haya una métrica por día
    },
    totalVisits: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    uniqueVisitors: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    // Whatsapp click metrics
    whatsappClicks: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    avgTimeSeconds: { 
        type: DataTypes.FLOAT,
        defaultValue: 0 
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
    tableName: 'admin_metrics', 
    timestamps: true 
});
module.exports = AdminMetric;
