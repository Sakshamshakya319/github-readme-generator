import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Save, Eye, Github, Mail, Globe, Linkedin } from 'lucide-react'
import TemplateSelector from '../components/TemplateSelector'
import TechSelector from '../components/TechSelector'

const Generator = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    projectName: '',
    description: '',
    installation: '',
    usage: '',
    features: '',
    technologies: '',
    author: '',
    email: '',
    github: '',
    linkedin: '',
    website: '',
    license: 'MIT',
    contributing: '',
    acknowledgments: '',
    template: 'professional'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleTemplateChange = (template) => {
    setFormData({
      ...formData,
      template
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.projectName || !formData.description) {
      toast.error('Project name and description are required!')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post('/api/readme/generate', formData)
      toast.success('README generated successfully!')
      navigate(`/preview/${response.data.id}`)
    } catch (error) {
      toast.error('Failed to generate README. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass-effect rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-8 text-center">Generate Your README</h1>
        
        <TemplateSelector 
          selectedTemplate={formData.template}
          onTemplateChange={handleTemplateChange}
        />
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Project Name *</label>
              <input
                type="text"
                name="projectName"
                value={formData.projectName}
                onChange={handleChange}
                className="input-field text-gray-900"
                placeholder="My Awesome Project"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Author Name</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="input-field text-gray-900"
                placeholder="Your Name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="input-field text-gray-900"
              placeholder="A brief description of what this project does and who it's for"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Technologies Used</label>
            <TechSelector 
              selectedTechs={formData.technologies}
              onTechChange={(techs) => setFormData({...formData, technologies: techs})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Features</label>
            <textarea
              name="features"
              value={formData.features}
              onChange={handleChange}
              rows="4"
              className="input-field text-gray-900"
              placeholder="- Feature 1&#10;- Feature 2&#10;- Feature 3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Installation Instructions</label>
            <textarea
              name="installation"
              value={formData.installation}
              onChange={handleChange}
              rows="4"
              className="input-field text-gray-900"
              placeholder="1. Clone the repo&#10;2. Install dependencies&#10;3. Run the project"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Usage</label>
            <textarea
              name="usage"
              value={formData.usage}
              onChange={handleChange}
              rows="4"
              className="input-field text-gray-900"
              placeholder="How to use your project..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field text-gray-900"
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">GitHub Username</label>
              <input
                type="text"
                name="github"
                value={formData.github}
                onChange={handleChange}
                className="input-field text-gray-900"
                placeholder="yourusername"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">LinkedIn</label>
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                className="input-field text-gray-900"
                placeholder="linkedin.com/in/yourprofile"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Website</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="input-field text-gray-900"
                placeholder="https://yourwebsite.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">License</label>
            <select
              name="license"
              value={formData.license}
              onChange={handleChange}
              className="input-field text-gray-900"
            >
              <option value="MIT">MIT</option>
              <option value="Apache-2.0">Apache 2.0</option>
              <option value="GPL-3.0">GPL 3.0</option>
              <option value="BSD-3-Clause">BSD 3-Clause</option>
              <option value="ISC">ISC</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Contributing Guidelines</label>
            <textarea
              name="contributing"
              value={formData.contributing}
              onChange={handleChange}
              rows="3"
              className="input-field text-gray-900"
              placeholder="How others can contribute to your project..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Acknowledgments</label>
            <textarea
              name="acknowledgments"
              value={formData.acknowledgments}
              onChange={handleChange}
              rows="3"
              className="input-field text-gray-900"
              placeholder="Credits, inspirations, or thanks..."
            />
          </div>

          <div className="flex gap-4 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Eye className="mr-2" size={20} />
                  Generate & Preview
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Generator