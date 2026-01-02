import Readme from '../models/Readme.js'

export const cleanupExpiredReadmes = async () => {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
    
    const result = await Readme.deleteMany({
      createdAt: { $lt: twentyFourHoursAgo }
    })
    
    console.log(`Cleaned up ${result.deletedCount} expired READMEs`)
  } catch (error) {
    console.error('Error during cleanup:', error)
  }
}