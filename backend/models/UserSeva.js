const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const UserSeva = sequelize.define('UserSeva', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    seva_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'sevas',
        key: 'id'
      }
    },
    event_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'events',
        key: 'id'
      }
    },
    booking_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    booking_time: {
      type: DataTypes.TIME,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'),
      defaultValue: 'pending'
    },
    payment_status: {
      type: DataTypes.ENUM('pending', 'paid', 'refunded'),
      defaultValue: 'pending'
    },
    amount_paid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    special_requirements: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'user_sevas',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['user_id']
      },
      {
        fields: ['seva_id']
      },
      {
        fields: ['booking_date']
      },
      {
        fields: ['status']
      }
    ]
  });

  // Hooks
  UserSeva.afterCreate(async (userSeva) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.increment('stats.sevas_completed', {
      where: { id: userSeva.user_id }
    });
  });

  return UserSeva;
};