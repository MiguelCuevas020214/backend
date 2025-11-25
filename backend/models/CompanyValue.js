
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const CompanyValue = sequelize.define('CompanyValue', {
    valueId: { 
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
    icon: { 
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
    tableName: 'company_values', 
    timestamps: false 
});
module.exports = CompanyValue;
