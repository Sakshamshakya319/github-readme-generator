import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Download, Copy, Eye } from 'lucide-react'

const Preview = () => {
  const { id } = useParams()
  const [readme, setReadme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showPreview, setShowPreview] = useState(true)

  useEffect(() => {
    fetchReadme()
  }, [id])

  const fetchReadme = async () => {
    try {
      const response = await axios.get(`/api/readme/${id}`)
      setReadme(response.data)
    } catch (error) {
      toast.error('README not found or expired')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    try {
      const response = await axios.get(`/api/readme/${id}/download`, {
        responseType: 'blob'
      })
      
      const blob = new Blob([response.data], { type: 'text/markdown' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'README.md'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast.success('README downloaded successfully!')
    } catch (error) {
      toast.error('Failed to download README')
      console.error(error)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(readme.content)
      toast.success('README copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy README')
      console.error(error)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  if (!readme) {
    return (
      <div className="text-center text-white">
        <h2 className="text-2xl font-bold mb-4">README Not Found</h2>
        <p>The README you're looking for doesn't exist or has expired.</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="glass-effect rounded-xl p-8 text-white">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">README Preview</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="glass-effect px-4 py-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300 flex items-center"
            >
              <Eye className="mr-2" size={16} />
              {showPreview ? 'Show Raw' : 'Show Preview'}
            </button>
            <button
              onClick={handleCopy}
              className="glass-effect px-4 py-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300 flex items-center"
            >
              <Copy className="mr-2" size={16} />
              Copy
            </button>
            <button
              onClick={handleDownload}
              className="btn-primary flex items-center"
            >
              <Download className="mr-2" size={16} />
              Download
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 text-gray-900 min-h-96">
          {showPreview ? (
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: readme.htmlContent }}
            />
          ) : (
            <pre className="whitespace-pre-wrap font-mono text-sm bg-gray-100 p-4 rounded overflow-auto">
              {readme.content}
            </pre>
          )}
        </div>

        <div className="mt-6 text-sm text-gray-300 text-center">
          <p>This README will be automatically deleted after 24 hours for privacy.</p>
          <p>Generated on: {new Date(readme.createdAt).toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default Preview