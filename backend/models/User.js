const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    phone_number: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true
      }
    },
    first_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 50]
      }
    },
    last_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 50]
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    profile_picture: {
      type: DataTypes.STRING,
      allowNull: true
    },
    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    role: {
      type: DataTypes.ENUM('user', 'admin', 'moderator'),
      defaultValue: 'user'
    },
    skills: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    hobbies: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: [0, 500]
      }
    },
    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: true
    },
    address: {
      type: DataTypes.JSONB,
      defaultValue: {
        street: null,
        city: null,
        state: null,
        pincode: null
      }
    },
    preferences: {
      type: DataTypes.JSONB,
      defaultValue: {
        notifications: {
          push: true,
          email: false,
          sms: false
        },
        privacy: {
          profile_visibility: 'public',
          show_phone_number: false
        }
      }
    },
    stats: {
      type: DataTypes.JSONB,
      defaultValue: {
        total_posts: 0,
        total_likes: 0,
        total_comments: 0,
        meditation_rounds: 0,
        sevas_completed: 0
      }
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    last_seen: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['phone_number']
      },
      {
        fields: ['email']
      },
      {
        fields: ['role']
      },
      {
        fields: ['is_active']
      }
    ]
  });

  // Instance methods
  User.prototype.getPublicProfile = function() {
    const userData = this.toJSON();
    delete userData.phone_number;
    delete userData.email;
    delete userData.preferences;
    delete userData.is_active;
    return userData;
  };

  User.prototype.getFullName = function() {
    return `${this.first_name} ${this.last_name}`;
  };

  // Class methods
  User.findByPhoneNumber = function(phoneNumber) {
    return this.findOne({ where: { phone_number: phoneNumber } });
  };

  User.findActiveUsers = function() {
    return this.findAll({ where: { is_active: true } });
  };

  User.findByRole = function(role) {
    return this.findAll({ where: { role: role } });
  };

  // Hooks
  User.beforeCreate(async (user) => {
    user.last_seen = new Date();
  });

  User.beforeUpdate(async (user) => {
    user.last_seen = new Date();
  });

  return User;
};