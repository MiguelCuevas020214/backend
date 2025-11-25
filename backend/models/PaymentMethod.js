
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const PaymentMethod = sequelize.define('PaymentMethod', {
    paymentMethodId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: { 
        type: DataTypes.STRING(100), 
        allowNull: false 
    },
    type: { 
        type: DataTypes.ENUM('bank', 'card', 'paypal', 'cash', 'other'),
        allowNull: false 
    },
    accountNumber: { 
        type: DataTypes.STRING(255) 
    },
    accountHolder: { 
        type: DataTypes.STRING(255) 
    },
    bankName: { 
        type: DataTypes.STRING(255) 
    },
    instructions: { 
        type: DataTypes.TEXT 
    },
    active: { 
        type: DataTypes.BOOLEAN,
        defaultValue: true 
    },
    order: { 
        type: DataTypes.INTEGER,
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
    tableName: 'payment_methods', 
    timestamps: false 
});
module.exports = PaymentMethod;
