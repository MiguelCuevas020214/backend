const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const Category = sequelize.define('Category', {
    categoryId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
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
    tableName: 'categories', 
    timestamps: false 
});
module.exports = Category;
