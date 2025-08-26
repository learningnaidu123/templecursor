const mongoose = require('mongoose');

const sadhanaSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  meditationRounds: {
    type: Number,
    default: 0,
    min: 0
  },
  duration: {
    type: Number, // in minutes
    default: 0,
    min: 0
  },
  practiceType: {
    type: String,
    enum: ['japa', 'meditation', 'pranayama', 'asana', 'bhajan', 'kirtan', 'reading', 'other'],
    default: 'meditation'
  },
  notes: {
    type: String,
    maxLength: 1000
  },
  mood: {
    type: String,
    enum: ['excellent', 'good', 'average', 'poor'],
    default: 'good'
  },
  location: {
    type: String,
    enum: ['temple', 'home', 'garden', 'other'],
    default: 'home'
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  streak: {
    current: {
      type: Number,
      default: 0
    },
    longest: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Compound index for user and date
sadhanaSchema.index({ user: 1, date: 1 }, { unique: true });
sadhanaSchema.index({ user: 1, createdAt: -1 });

// Virtual for formatted date
sadhanaSchema.virtual('formattedDate').get(function() {
  return this.date.toISOString().split('T')[0];
});

// Method to calculate streak
sadhanaSchema.methods.calculateStreak = async function() {
  const Sadhana = mongoose.model('Sadhana');
  const user = this.user;
  
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Get all sadhana records for this user, sorted by date
  const records = await Sadhana.find({ 
    user: user,
    isCompleted: true 
  }).sort({ date: -1 });
  
  for (let i = 0; i < records.length; i++) {
    const record = records[i];
    const recordDate = new Date(record.date);
    recordDate.setHours(0, 0, 0, 0);
    
    if (i === 0) {
      // Check if today's record exists
      if (recordDate.getTime() === today.getTime()) {
        currentStreak = 1;
        tempStreak = 1;
      } else {
        // Check if yesterday's record exists
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        if (recordDate.getTime() === yesterday.getTime()) {
          currentStreak = 1;
          tempStreak = 1;
        }
      }
    } else {
      const prevRecord = records[i - 1];
      const prevDate = new Date(prevRecord.date);
      prevDate.setHours(0, 0, 0, 0);
      
      const dayDiff = Math.floor((prevDate - recordDate) / (1000 * 60 * 60 * 24));
      
      if (dayDiff === 1) {
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
        if (currentStreak > 0) {
          currentStreak++;
        }
      } else {
        tempStreak = 1;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
      }
    }
  }
  
  this.streak = {
    current: currentStreak,
    longest: longestStreak
  };
  
  return this.streak;
};

// Pre-save middleware to update user stats
sadhanaSchema.pre('save', async function(next) {
  if (this.isModified('meditationRounds') || this.isModified('duration')) {
    const User = mongoose.model('User');
    const user = await User.findById(this.user);
    
    if (user) {
      // Update total meditation rounds
      const totalRounds = await mongoose.model('Sadhana').aggregate([
        { $match: { user: this.user } },
        { $group: { _id: null, total: { $sum: '$meditationRounds' } } }
      ]);
      
      await User.findByIdAndUpdate(this.user, {
        'stats.meditationRounds': totalRounds[0]?.total || 0
      });
    }
  }
  next();
});

module.exports = mongoose.model('Sadhana', sadhanaSchema);