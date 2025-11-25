
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const CompanyStat = sequelize.define('CompanyStat', {
    statId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    value: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    label: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    order: { 
        type: DataTypes.INTEGER,
        defaultValue: 0 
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
    tableName: 'company_stats', 
    timestamps: false 
});
module.exports = CompanyStat;
