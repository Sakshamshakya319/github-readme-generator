import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cron from 'node-cron'
import readmeRoutes from './routes/readme.js'
import { cleanupExpiredReadmes } from './utils/cleanup.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB connection
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://sakshamshakya319:vBHyL2kqvaURHvs4@github-readme.3ucglg5.mongodb.net/?appName=github-readme'
    await mongoose.connect(mongoUri)
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

// Routes
app.use('/api/readme', readmeRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Cleanup expired READMEs every hour
cron.schedule('0 * * * *', () => {
  console.log('Running cleanup job...')
  cleanupExpiredReadmes()
})

// Start server
const startServer = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()

export default app