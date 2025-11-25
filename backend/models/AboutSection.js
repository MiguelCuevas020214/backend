const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const AboutSection = sequelize.define('AboutSection', {
    sectionId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    title: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    content: { 
        type: DataTypes.TEXT, 
        allowNull: false 
    },
    active: { 
        type: DataTypes.BOOLEAN,
        defaultValue: true 
    },
}, { 
    tableName: 'about_sections', 
    timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
});

module.exports = AboutSection;
