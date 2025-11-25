
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const HeroSection = sequelize.define('HeroSection', {
    heroId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    title: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    subtitle: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    imageUrl: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    active: { 
        type: DataTypes.BOOLEAN,
        defaultValue: true 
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
    tableName: 'hero_sections', 
    timestamps: false 
});
module.exports = HeroSection;
