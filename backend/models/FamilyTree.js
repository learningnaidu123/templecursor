const mongoose = require('mongoose');

const familyTreeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  familyName: {
    type: String,
    required: true,
    trim: true
  },
  members: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    relationship: {
      type: String,
      enum: ['self', 'father', 'mother', 'spouse', 'son', 'daughter', 'brother', 'sister', 'grandfather', 'grandmother', 'uncle', 'aunt', 'cousin', 'other'],
      required: true
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other']
    },
    dateOfBirth: Date,
    dateOfDeath: Date,
    isAlive: {
      type: Boolean,
      default: true
    },
    photo: String,
    phoneNumber: String,
    email: String,
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    },
    occupation: String,
    education: String,
    interests: [String],
    spiritualPractices: [String],
    notes: String,
    customFields: mongoose.Schema.Types.Mixed
  }],
  relationships: [{
    from: {
      type: String, // member name
      required: true
    },
    to: {
      type: String, // member name
      required: true
    },
    relationshipType: {
      type: String,
      enum: ['parent-child', 'spouse', 'sibling', 'grandparent-grandchild', 'other'],
      required: true
    }
  }],
  privacy: {
    visibility: {
      type: String,
      enum: ['private', 'family', 'public'],
      default: 'family'
    },
    allowSearch: {
      type: Boolean,
      default: false
    }
  },
  settings: {
    showPhotos: {
      type: Boolean,
      default: true
    },
    showContactInfo: {
      type: Boolean,
      default: false
    },
    showDates: {
      type: Boolean,
      default: true
    }
  },
  isComplete: {
    type: Boolean,
    default: false
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes
familyTreeSchema.index({ user: 1 });
familyTreeSchema.index({ 'members.name': 1 });
familyTreeSchema.index({ familyName: 1 });
familyTreeSchema.index({ privacy: 1 });

// Virtual for member count
familyTreeSchema.virtual('memberCount').get(function() {
  return this.members.length;
});

// Virtual for living members count
familyTreeSchema.virtual('livingMemberCount').get(function() {
  return this.members.filter(member => member.isAlive).length;
});

// Method to add family member
familyTreeSchema.methods.addMember = function(memberData) {
  this.members.push(memberData);
  this.lastUpdated = new Date();
  return this.save();
};

// Method to remove family member
familyTreeSchema.methods.removeMember = function(memberName) {
  this.members = this.members.filter(member => member.name !== memberName);
  this.relationships = this.relationships.filter(rel => 
    rel.from !== memberName && rel.to !== memberName
  );
  this.lastUpdated = new Date();
  return this.save();
};

// Method to update member
familyTreeSchema.methods.updateMember = function(memberName, updateData) {
  const memberIndex = this.members.findIndex(member => member.name === memberName);
  if (memberIndex !== -1) {
    this.members[memberIndex] = { ...this.members[memberIndex], ...updateData };
    this.lastUpdated = new Date();
  }
  return this.save();
};

// Method to add relationship
familyTreeSchema.methods.addRelationship = function(from, to, relationshipType) {
  this.relationships.push({ from, to, relationshipType });
  this.lastUpdated = new Date();
  return this.save();
};

// Method to get family tree structure
familyTreeSchema.methods.getTreeStructure = function() {
  const tree = {
    name: this.familyName,
    members: this.members,
    relationships: this.relationships
  };
  
  // Build hierarchical structure
  const memberMap = new Map();
  this.members.forEach(member => {
    memberMap.set(member.name, { ...member.toObject(), children: [] });
  });
  
  this.relationships.forEach(rel => {
    if (rel.relationshipType === 'parent-child') {
      const parent = memberMap.get(rel.from);
      const child = memberMap.get(rel.to);
      if (parent && child) {
        parent.children.push(child);
      }
    }
  });
  
  // Find root members (those without parents)
  const rootMembers = Array.from(memberMap.values()).filter(member => {
    return !this.relationships.some(rel => 
      rel.to === member.name && rel.relationshipType === 'parent-child'
    );
  });
  
  tree.hierarchy = rootMembers;
  return tree;
};

// Pre-save middleware to update completion status
familyTreeSchema.pre('save', function(next) {
  // Consider complete if has at least 3 members (self + parents)
  this.isComplete = this.members.length >= 3;
  next();
});

module.exports = mongoose.model('FamilyTree', familyTreeSchema);