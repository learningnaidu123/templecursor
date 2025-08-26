const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Seva = sequelize.define('Seva', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    seva_type: {
      type: DataTypes.ENUM('daily', 'weekly', 'monthly', 'special', 'festival'),
      defaultValue: 'daily'
    },
    duration: {
      type: DataTypes.INTEGER, // in minutes
      allowNull: true
    },
    cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    max_bookings_per_day: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    booking_advance_days: {
      type: DataTypes.INTEGER,
      defaultValue: 7
    },
    requirements: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    image_url: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    tableName: 'sevas',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['seva_type']
      },
      {
        fields: ['is_active']
      }
    ]
  });

  // Instance methods
  Seva.prototype.isAvailable = function() {
    return this.is_active;
  };

  // Class methods
  Seva.findActive = function() {
    return this.findAll({
      where: {
        is_active: true
      },
      order: [['name', 'ASC']]
    });
  };

  Seva.findByType = function(type) {
    return this.findAll({
      where: {
        seva_type: type,
        is_active: true
      },
      order: [['name', 'ASC']]
    });
  };

  return Seva;
};