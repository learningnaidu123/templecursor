const mongoose = require('mongoose');

const feedSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    maxLength: 2000
  },
  media: [{
    type: {
      type: String,
      enum: ['image', 'video'],
      required: true
    },
    url: {
      type: String,
      required: true
    },
    thumbnail: String,
    duration: Number // for videos
  }],
  likes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    content: {
      type: String,
      required: true,
      maxLength: 500
    },
    likes: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }],
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  shares: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    platform: {
      type: String,
      enum: ['whatsapp', 'copy_link', 'internal']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  saves: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  tags: [{
    type: String,
    trim: true
  }],
  category: {
    type: String,
    enum: ['general', 'spiritual', 'event', 'announcement', 'meditation', 'seva'],
    default: 'general'
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isApproved: {
    type: Boolean,
    default: true
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  viewCount: {
    type: Number,
    default: 0
  },
  location: {
    type: {
      type: String,
      default: 'Point'
    },
    coordinates: [Number] // [longitude, latitude]
  }
}, {
  timestamps: true
});

// Indexes for better performance
feedSchema.index({ author: 1, createdAt: -1 });
feedSchema.index({ category: 1, createdAt: -1 });
feedSchema.index({ tags: 1 });
feedSchema.index({ isPublic: 1, isApproved: 1, isDeleted: 1 });
feedSchema.index({ location: '2dsphere' });

// Virtual for like count
feedSchema.virtual('likeCount').get(function() {
  return this.likes.length;
});

// Virtual for comment count
feedSchema.virtual('commentCount').get(function() {
  return this.comments.length;
});

// Virtual for share count
feedSchema.virtual('shareCount').get(function() {
  return this.shares.length;
});

// Method to check if user has liked
feedSchema.methods.hasUserLiked = function(userId) {
  return this.likes.some(like => like.user.toString() === userId.toString());
};

// Method to check if user has saved
feedSchema.methods.hasUserSaved = function(userId) {
  return this.saves.some(save => save.user.toString() === userId.toString());
};

// Pre-save middleware to update user stats
feedSchema.pre('save', async function(next) {
  if (this.isNew) {
    const User = mongoose.model('User');
    await User.findByIdAndUpdate(this.author, {
      $inc: { 'stats.totalPosts': 1 }
    });
  }
  next();
});

module.exports = mongoose.model('Feed', feedSchema);