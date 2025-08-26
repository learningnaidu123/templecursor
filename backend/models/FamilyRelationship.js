const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const FamilyRelationship = sequelize.define('FamilyRelationship', {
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
    from_member_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'family_members',
        key: 'id'
      }
    },
    to_member_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'family_members',
        key: 'id'
      }
    },
    relationship_type: {
      type: DataTypes.ENUM('parent-child', 'spouse', 'sibling', 'grandparent-grandchild', 'other'),
      allowNull: false
    }
  }, {
    tableName: 'family_relationships',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['family_tree_id']
      },
      {
        fields: ['from_member_id']
      },
      {
        fields: ['to_member_id']
      },
      {
        fields: ['relationship_type']
      }
    ]
  });

  return FamilyRelationship;
};