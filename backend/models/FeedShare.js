const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FeedShare = sequelize.define('FeedShare', {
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
    feed_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'feeds',
        key: 'id'
      }
    },
    platform: {
      type: DataTypes.ENUM('whatsapp', 'copy_link', 'internal'),
      allowNull: false
    }
  }, {
    tableName: 'feed_shares',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['feed_id']
      },
      {
        fields: ['user_id']
      },
      {
        fields: ['platform']
      }
    ]
  });

  return FeedShare;
};