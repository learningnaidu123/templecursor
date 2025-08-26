const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FamilyTree = sequelize.define('FamilyTree', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    family_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    privacy_visibility: {
      type: DataTypes.ENUM('private', 'family', 'public'),
      defaultValue: 'family'
    },
    allow_search: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    settings: {
      type: DataTypes.JSONB,
      defaultValue: {
        show_photos: true,
        show_contact_info: false,
        show_dates: true
      }
    },
    is_complete: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    last_updated: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'family_trees',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['user_id']
      },
      {
        fields: ['family_name']
      },
      {
        fields: ['privacy_visibility']
      }
    ]
  });

  // Instance methods
  FamilyTree.prototype.getMemberCount = function() {
    return this.countMembers();
  };

  FamilyTree.prototype.getLivingMemberCount = async function() {
    const members = await this.getMembers();
    return members.filter(member => member.is_alive).length;
  };

  // Class methods
  FamilyTree.findByUserId = function(userId) {
    return this.findOne({
      where: { user_id: userId },
      include: [
        {
          model: sequelize.models.FamilyMember,
          as: 'members'
        },
        {
          model: sequelize.models.FamilyRelationship,
          as: 'relationships'
        }
      ]
    });
  };

  // Hooks
  FamilyTree.beforeUpdate(async (familyTree) => {
    familyTree.last_updated = new Date();
  });

  return FamilyTree;
};