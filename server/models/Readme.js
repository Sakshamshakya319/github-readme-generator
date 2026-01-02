import mongoose from 'mongoose'

const readmeSchema = new mongoose.Schema({
  projectName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  installation: String,
  usage: String,
  features: String,
  technologies: String,
  author: String,
  email: String,
  github: String,
  linkedin: String,
  website: String,
  license: {
    type: String,
    default: 'MIT'
  },
  contributing: String,
  acknowledgments: String,
  template: {
    type: String,
    default: 'professional',
    enum: ['professional', 'creative', 'minimal']
  },
  content: {
    type: String,
    required: true
  },
  htmlContent: String,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400 // 24 hours in seconds
  }
})

export default mongoose.model('Readme', readmeSchema)