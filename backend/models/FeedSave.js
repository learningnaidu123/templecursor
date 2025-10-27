const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FeedSave = sequelize.define('FeedSave', {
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
    }
  }, {
    tableName: 'feed_saves',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['user_id', 'feed_id']
      },
      {
        fields: ['feed_id']
      },
      {
        fields: ['user_id']
      }
    ]
  });

  return FeedSave;
};