const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Event = sequelize.define('Event', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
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
    start_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: true
    },
    location: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    event_type: {
      type: DataTypes.ENUM('puja', 'celebration', 'ceremony', 'workshop', 'meeting', 'other'),
      defaultValue: 'other'
    },
    is_recurring: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    recurrence_pattern: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    max_participants: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    current_participants: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    image_url: {
      type: DataTypes.STRING,
      allowNull: true
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  }, {
    tableName: 'events',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['start_date']
      },
      {
        fields: ['event_type']
      },
      {
        fields: ['is_active']
      },
      {
        fields: ['created_by']
      }
    ]
  });

  // Instance methods
  Event.prototype.isFull = function() {
    return this.max_participants && this.current_participants >= this.max_participants;
  };

  Event.prototype.canRegister = function() {
    return this.is_active && !this.isFull();
  };

  // Class methods
  Event.findUpcoming = function(limit = 10) {
    const now = new Date();
    return this.findAll({
      where: {
        start_date: {
          [sequelize.Op.gte]: now
        },
        is_active: true
      },
      order: [['start_date', 'ASC']],
      limit: limit
    });
  };

  Event.findByDateRange = function(startDate, endDate) {
    return this.findAll({
      where: {
        start_date: {
          [sequelize.Op.between]: [startDate, endDate]
        },
        is_active: true
      },
      order: [['start_date', 'ASC']]
    });
  };

  return Event;
};