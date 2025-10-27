const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FamilyMember = sequelize.define('FamilyMember', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    family_tree_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'family_trees',
        key: 'id'
      }
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    relationship: {
      type: DataTypes.ENUM('self', 'father', 'mother', 'spouse', 'son', 'daughter', 'brother', 'sister', 'grandfather', 'grandmother', 'uncle', 'aunt', 'cousin', 'other'),
      allowNull: false
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: true
    },
    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    date_of_death: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    is_alive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    photo: {
      type: DataTypes.STRING,
      allowNull: true
    },
    phone_number: {
      type: DataTypes.STRING,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: true
      }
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
    occupation: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    education: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    interests: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    spiritual_practices: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    custom_fields: {
      type: DataTypes.JSONB,
      defaultValue: {}
    }
  }, {
    tableName: 'family_members',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['family_tree_id']
      },
      {
        fields: ['name']
      },
      {
        fields: ['relationship']
      }
    ]
  });

  return FamilyMember;
};