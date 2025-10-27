const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Sadhana = sequelize.define('Sadhana', {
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
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    meditation_rounds: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    duration: {
      type: DataTypes.INTEGER, // in minutes
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    practice_type: {
      type: DataTypes.ENUM('japa', 'meditation', 'pranayama', 'asana', 'bhajan', 'kirtan', 'reading', 'other'),
      defaultValue: 'meditation'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: [0, 1000]
      }
    },
    mood: {
      type: DataTypes.ENUM('excellent', 'good', 'average', 'poor'),
      defaultValue: 'good'
    },
    location: {
      type: DataTypes.ENUM('temple', 'home', 'garden', 'other'),
      defaultValue: 'home'
    },
    is_completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    streak_current: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    streak_longest: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'sadhana',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['user_id', 'date']
      },
      {
        fields: ['user_id']
      },
      {
        fields: ['date']
      }
    ]
  });

  // Instance methods
  Sadhana.prototype.calculateStreak = async function() {
    const { Sadhana: SadhanaModel } = sequelize.models;
    
    const records = await SadhanaModel.findAll({
      where: {
        user_id: this.user_id,
        is_completed: true
      },
      order: [['date', 'DESC']]
    });

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < records.length; i++) {
      const record = records[i];
      const recordDate = new Date(record.date);
      recordDate.setHours(0, 0, 0, 0);
      
      if (i === 0) {
        if (recordDate.getTime() === today.getTime()) {
          currentStreak = 1;
          tempStreak = 1;
        } else {
          const yesterday = new Date(today);
          yesterday.setDate(yesterday.getDate() - 1);
          if (recordDate.getTime() === yesterday.getTime()) {
            currentStreak = 1;
            tempStreak = 1;
          }
        }
      } else {
        const prevRecord = records[i - 1];
        const prevDate = new Date(prevRecord.date);
        prevDate.setHours(0, 0, 0, 0);
        
        const dayDiff = Math.floor((prevDate - recordDate) / (1000 * 60 * 60 * 24));
        
        if (dayDiff === 1) {
          tempStreak++;
          if (tempStreak > longestStreak) {
            longestStreak = tempStreak;
          }
          if (currentStreak > 0) {
            currentStreak++;
          }
        } else {
          tempStreak = 1;
          if (tempStreak > longestStreak) {
            longestStreak = tempStreak;
          }
        }
      }
    }
    
    this.streak_current = currentStreak;
    this.streak_longest = longestStreak;
    
    return { current: currentStreak, longest: longestStreak };
  };

  // Class methods
  Sadhana.findTodayByUser = function(userId) {
    const today = new Date().toISOString().split('T')[0];
    return this.findOne({
      where: {
        user_id: userId,
        date: today
      }
    });
  };

  Sadhana.findByUserAndDate = function(userId, date) {
    return this.findOne({
      where: {
        user_id: userId,
        date: date
      }
    });
  };

  Sadhana.findHistoryByUser = function(userId, options = {}) {
    return this.findAll({
      where: {
        user_id: userId
      },
      order: [['date', 'DESC']],
      ...options
    });
  };

  // Hooks
  Sadhana.afterCreate(async (sadhana) => {
    if (sadhana.meditation_rounds > 0 || sadhana.duration > 0) {
      // Update user stats
      const { User } = sequelize.models;
      await User.increment('stats.meditation_rounds', {
        by: sadhana.meditation_rounds,
        where: { id: sadhana.user_id }
      });
    }
  });

  Sadhana.afterUpdate(async (sadhana) => {
    if (sadhana.changed('meditation_rounds') || sadhana.changed('duration')) {
      // Update user stats
      const { User } = sequelize.models;
      const previousValues = sadhana._previousDataValues;
      
      if (previousValues) {
        const roundDiff = (sadhana.meditation_rounds || 0) - (previousValues.meditation_rounds || 0);
        if (roundDiff !== 0) {
          await User.increment('stats.meditation_rounds', {
            by: roundDiff,
            where: { id: sadhana.user_id }
          });
        }
      }
    }
  });

  return Sadhana;
};