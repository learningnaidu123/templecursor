const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME || 'temple_app',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true
    }
  }
);

// Import models
const User = require('./User')(sequelize, Sequelize);
const Feed = require('./Feed')(sequelize, Sequelize);
const FeedLike = require('./FeedLike')(sequelize, Sequelize);
const FeedComment = require('./FeedComment')(sequelize, Sequelize);
const FeedShare = require('./FeedShare')(sequelize, Sequelize);
const FeedSave = require('./FeedSave')(sequelize, Sequelize);
const Sadhana = require('./Sadhana')(sequelize, Sequelize);
const FamilyTree = require('./FamilyTree')(sequelize, Sequelize);
const FamilyMember = require('./FamilyMember')(sequelize, Sequelize);
const FamilyRelationship = require('./FamilyRelationship')(sequelize, Sequelize);
const Event = require('./Event')(sequelize, Sequelize);
const Seva = require('./Seva')(sequelize, Sequelize);
const UserSeva = require('./UserSeva')(sequelize, Sequelize);
const UserFollow = require('./UserFollow')(sequelize, Sequelize);

// Define associations
const defineAssociations = () => {
  // User associations
  User.hasMany(Feed, { foreignKey: 'author_id', as: 'posts' });
  User.hasMany(Sadhana, { foreignKey: 'user_id', as: 'sadhanaRecords' });
  User.hasOne(FamilyTree, { foreignKey: 'user_id', as: 'familyTree' });
  User.hasMany(FeedLike, { foreignKey: 'user_id', as: 'likes' });
  User.hasMany(FeedComment, { foreignKey: 'user_id', as: 'comments' });
  User.hasMany(FeedShare, { foreignKey: 'user_id', as: 'shares' });
  User.hasMany(FeedSave, { foreignKey: 'user_id', as: 'saves' });
  User.hasMany(UserSeva, { foreignKey: 'user_id', as: 'bookedSevas' });

  // Feed associations
  Feed.belongsTo(User, { foreignKey: 'author_id', as: 'author' });
  Feed.hasMany(FeedLike, { foreignKey: 'feed_id', as: 'likes' });
  Feed.hasMany(FeedComment, { foreignKey: 'feed_id', as: 'comments' });
  Feed.hasMany(FeedShare, { foreignKey: 'feed_id', as: 'shares' });
  Feed.hasMany(FeedSave, { foreignKey: 'feed_id', as: 'saves' });

  // FeedLike associations
  FeedLike.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  FeedLike.belongsTo(Feed, { foreignKey: 'feed_id', as: 'feed' });

  // FeedComment associations
  FeedComment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  FeedComment.belongsTo(Feed, { foreignKey: 'feed_id', as: 'feed' });

  // FeedShare associations
  FeedShare.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  FeedShare.belongsTo(Feed, { foreignKey: 'feed_id', as: 'feed' });

  // FeedSave associations
  FeedSave.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  FeedSave.belongsTo(Feed, { foreignKey: 'feed_id', as: 'feed' });

  // Sadhana associations
  Sadhana.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

  // FamilyTree associations
  FamilyTree.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  FamilyTree.hasMany(FamilyMember, { foreignKey: 'family_tree_id', as: 'members' });
  FamilyTree.hasMany(FamilyRelationship, { foreignKey: 'family_tree_id', as: 'relationships' });

  // FamilyMember associations
  FamilyMember.belongsTo(FamilyTree, { foreignKey: 'family_tree_id', as: 'familyTree' });

  // FamilyRelationship associations
  FamilyRelationship.belongsTo(FamilyTree, { foreignKey: 'family_tree_id', as: 'familyTree' });

  // Event associations
  Event.hasMany(UserSeva, { foreignKey: 'event_id', as: 'registrations' });

  // Seva associations
  Seva.hasMany(UserSeva, { foreignKey: 'seva_id', as: 'bookings' });

  // UserSeva associations
  UserSeva.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  UserSeva.belongsTo(Seva, { foreignKey: 'seva_id', as: 'seva' });
  UserSeva.belongsTo(Event, { foreignKey: 'event_id', as: 'event' });

  // UserFollow associations (for following system)
  UserFollow.belongsTo(User, { foreignKey: 'follower_id', as: 'follower' });
  UserFollow.belongsTo(User, { foreignKey: 'following_id', as: 'following' });
};

// Initialize associations
defineAssociations();

module.exports = {
  sequelize,
  Sequelize,
  User,
  Feed,
  FeedLike,
  FeedComment,
  FeedShare,
  FeedSave,
  Sadhana,
  FamilyTree,
  FamilyMember,
  FamilyRelationship,
  Event,
  Seva,
  UserSeva,
  UserFollow
};