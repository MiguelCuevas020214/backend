const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Tour = sequelize.define(
  "Tour",
  {
    tourId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    shortDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    fullDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    imageUrl: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    adultPrice: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    childPrice: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    childAgeRange: {
      type: DataTypes.STRING(255),
    },
    reservationDeposit: {
      type: DataTypes.INTEGER,
    },
    currency: {
      type: DataTypes.STRING(50),
      defaultValue: "MXN",
    },
    duration: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    maxGroupSize: {
      type: DataTypes.INTEGER,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    paymentDeadline: {
      type: DataTypes.DATEONLY,
    },
    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.INTEGER,
    },
    includes: {
      type: DataTypes.JSON,
    },
    exclusions: {
      type: DataTypes.JSON,
    },
    requirements: {
      type: DataTypes.JSON,
    },
    accommodations: {
      type: DataTypes.JSON,
    },
    activities: {
      type: DataTypes.JSON,
    },
    meetingPoint: {
      type: DataTypes.STRING(255),
    },
    departureTime: {
      type: DataTypes.STRING(255),
    },
    cancellationPolicy: {
      type: DataTypes.TEXT,
    },
    importantInfo: {
      type: DataTypes.TEXT,
    },
    disclaimer: {
      type: DataTypes.TEXT,
    },
    isPopular: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    popularOrder: {
      type: DataTypes.INTEGER,
    },
    rating: {
      type: DataTypes.FLOAT,
    },
    reviewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    createdBy: {
      type: DataTypes.INTEGER,
    },
    updatedBy: {
      type: DataTypes.INTEGER,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    deletedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "userId",
      },
    },
  },
  {
    tableName: "tours",
    timestamps: false,
    paranoid: false 
}
);
module.exports = Tour;
