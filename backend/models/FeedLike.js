const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FeedLike = sequelize.define('FeedLike', {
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
    tableName: 'feed_likes',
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

  // Hooks
  FeedLike.afterCreate(async (like) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.increment('stats.total_likes', {
      where: { id: like.user_id }
    });
  });

  FeedLike.afterDestroy(async (like) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.decrement('stats.total_likes', {
      where: { id: like.user_id }
    });
  });

  return FeedLike;
};