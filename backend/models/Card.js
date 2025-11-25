
const { DataTypes } = require('sequelize');
const  sequelize   = require('../config/database');


const Card = sequelize.define('Card', {
    cardId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    title: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    description: { 
        type: DataTypes.TEXT, 
        allowNull: false 
    },
    imageUrl: { 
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
    tableName: 'cards', 
    timestamps: false 
});

module.exports = Card;
