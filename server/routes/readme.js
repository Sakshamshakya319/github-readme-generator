import express from 'express'
import { marked } from 'marked'
import Readme from '../models/Readme.js'
import { generateReadmeContent } from '../utils/readmeGenerator.js'

const router = express.Router()

// Generate README
router.post('/generate', async (req, res) => {
  try {
    const readmeContent = generateReadmeContent(req.body)
    const htmlContent = marked(readmeContent)
    
    const readme = new Readme({
      ...req.body,
      content: readmeContent,
      htmlContent
    })
    
    await readme.save()
    
    res.json({
      id: readme._id,
      message: 'README generated successfully'
    })
  } catch (error) {
    console.error('Error generating README:', error)
    res.status(500).json({ error: 'Failed to generate README' })
  }
})

// Get README by ID
router.get('/:id', async (req, res) => {
  try {
    const readme = await Readme.findById(req.params.id)
    
    if (!readme) {
      return res.status(404).json({ error: 'README not found' })
    }
    
    res.json(readme)
  } catch (error) {
    console.error('Error fetching README:', error)
    res.status(500).json({ error: 'Failed to fetch README' })
  }
})

// Download README
router.get('/:id/download', async (req, res) => {
  try {
    const readme = await Readme.findById(req.params.id)
    
    if (!readme) {
      return res.status(404).json({ error: 'README not found' })
    }
    
    res.setHeader('Content-Type', 'text/markdown')
    res.setHeader('Content-Disposition', 'attachment; filename="README.md"')
    res.send(readme.content)
  } catch (error) {
    console.error('Error downloading README:', error)
    res.status(500).json({ error: 'Failed to download README' })
  }
})

export default router