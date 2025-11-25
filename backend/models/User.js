
const { DataTypes } = require('sequelize');
const  sequelize  = require('../config/database');


const User = sequelize.define('User', {
    userId: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    name: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    email: { 
        type: DataTypes.STRING(255), 
        allowNull: false,
        unique: true 
    },
    passwordHash: { 
        type: DataTypes.STRING(255), 
        allowNull: false 
    },
    role: { 
        type: DataTypes.ENUM('user', 'team_member', 'admin'), 
        defaultValue: 'user' 
    },
    bio: { 
        type: DataTypes.TEXT 
    },
    imageUrl: { 
          type: DataTypes.TEXT,
    },
    linkedin: { 
        type: DataTypes.STRING(255) 
    },
    order: { 
        type: DataTypes.INTEGER 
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
    tableName: 'users', 
    timestamps: false 
});

module.exports = User;
