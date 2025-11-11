import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: false,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  images: [
    {
      type: String,
      required: true
    }
  ],
  category: {
    type: String,
    default: 'General'
  }
}, {
  timestamps: true
});

// Generate slug from title if not present
projectSchema.pre('save', function (next) {
  if (!this.isModified('title') && this.slug) return next();
  const base = (this.title || 'project')
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  this.slug = base;
  next();
});

export default mongoose.model('Project', projectSchema);


