const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Feed = sequelize.define('Feed', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    author_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 2000]
      }
    },
    media: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    tags: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    category: {
      type: DataTypes.ENUM('general', 'spiritual', 'event', 'announcement', 'meditation', 'seva'),
      defaultValue: 'general'
    },
    is_public: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    is_approved: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    view_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    location: {
      type: DataTypes.JSONB,
      allowNull: true
    }
  }, {
    tableName: 'feeds',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['author_id']
      },
      {
        fields: ['category']
      },
      {
        fields: ['is_public', 'is_approved', 'is_deleted']
      },
      {
        fields: ['created_at']
      }
    ]
  });

  // Instance methods
  Feed.prototype.incrementViewCount = function() {
    this.view_count += 1;
    return this.save();
  };

  Feed.prototype.getLikeCount = function() {
    return this.countLikes();
  };

  Feed.prototype.getCommentCount = function() {
    return this.countComments();
  };

  Feed.prototype.getShareCount = function() {
    return this.countShares();
  };

  // Class methods
  Feed.findPublicPosts = function(options = {}) {
    return this.findAll({
      where: {
        is_public: true,
        is_approved: true,
        is_deleted: false
      },
      include: [
        {
          model: sequelize.models.User,
          as: 'author',
          attributes: ['id', 'first_name', 'last_name', 'profile_picture']
        }
      ],
      order: [['created_at', 'DESC']],
      ...options
    });
  };

  Feed.findByAuthor = function(authorId, options = {}) {
    return this.findAll({
      where: {
        author_id: authorId,
        is_deleted: false
      },
      include: [
        {
          model: sequelize.models.User,
          as: 'author',
          attributes: ['id', 'first_name', 'last_name', 'profile_picture']
        }
      ],
      order: [['created_at', 'DESC']],
      ...options
    });
  };

  Feed.findByCategory = function(category, options = {}) {
    return this.findAll({
      where: {
        category: category,
        is_public: true,
        is_approved: true,
        is_deleted: false
      },
      include: [
        {
          model: sequelize.models.User,
          as: 'author',
          attributes: ['id', 'first_name', 'last_name', 'profile_picture']
        }
      ],
      order: [['created_at', 'DESC']],
      ...options
    });
  };

  // Hooks
  Feed.afterCreate(async (feed) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.increment('stats.total_posts', {
      where: { id: feed.author_id }
    });
  });

  Feed.afterDestroy(async (feed) => {
    // Update user stats
    const { User } = sequelize.models;
    await User.decrement('stats.total_posts', {
      where: { id: feed.author_id }
    });
  });

  return Feed;
};