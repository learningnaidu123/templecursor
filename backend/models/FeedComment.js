const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FeedComment = sequelize.define('FeedComment', {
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
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 500]
      }
    },
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    tableName: 'feed_comments',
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
        fields: ['created_at']
      }
    ]
  });

  // Hooks
  FeedComment.afterCreate(async (comment) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.increment('stats.total_comments', {
      where: { id: comment.user_id }
    });
  });

  FeedComment.afterDestroy(async (comment) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.decrement('stats.total_comments', {
      where: { id: comment.user_id }
    });
  });

  return FeedComment;
};