
const { DataTypes } = require('sequelize');
const sequelize  = require('../config/database');


const CompanySetting = sequelize.define('CompanySetting', {
    settingId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    settingKey: { 
        type: DataTypes.STRING(100), 
        allowNull: false,
        unique: true 
    },
    settingValue: { 
        type: DataTypes.TEXT, 
        allowNull: false 
    },
    description: { 
        type: DataTypes.STRING(255) 
    },
    category: { 
        type: DataTypes.ENUM('payment', 'contact', 'general', 'social'),
        defaultValue: 'general'
    },
    updatedAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
    }
}, { 
    tableName: 'company_settings', 
    timestamps: false 
});
module.exports = CompanySetting;
