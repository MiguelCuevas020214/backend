
const { DataTypes } = require('sequelize');
const sequelize  = require('../config/database');


const AdminAnalytic = sequelize.define('AdminAnalytic', {
    analyticsId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    totalVisits: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    uniqueVisitors: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    avgTimeSeconds: { 
        type: DataTypes.FLOAT,
        defaultValue: 0 
    },
    mostVisitedTourName: { 
        type: DataTypes.STRING(255) 
    },
    mostVisitedTourViews: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
    },
    averageViewsPerTour: { 
        type: DataTypes.FLOAT,
        defaultValue: 0 
    },
    whatsappClickRatePercent: { 
        type: DataTypes.FLOAT,
        defaultValue: 0 
    },
    averageDwellPerTourSeconds: { 
        type: DataTypes.FLOAT,
        defaultValue: 0 
    },
    leastVisitedTours: { 
        type: DataTypes.JSON 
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
    tableName: 'admin_analytics', 
    timestamps: false 
});
module.exports = AdminAnalytic;
