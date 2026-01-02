import React from 'react'
import { Check } from 'lucide-react'

const templates = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Clean layout with tech badges, GitHub stats, and professional styling',
    preview: '# Project Name\n\n![React](badge) ![Node.js](badge)\n\n## 📋 Description\nA professional project...'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design with animations, typing effects, and colorful badges',
    preview: '🚀 Project Name\n\n✨ Animated typing effect\n🛠️ Beautiful tech icons\n📊 GitHub stats'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and clean design focusing on content without distractions',
    preview: '# Project Name\n\nDescription\n\n## Technologies\nReact, Node.js\n\n## Installation'
  }
]

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-4 text-white">Choose a Template</h3>
      <div className="grid md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`glass-effect p-4 rounded-lg cursor-pointer transition-all duration-300 hover:bg-white hover:bg-opacity-20 ${
              selectedTemplate === template.id ? 'ring-2 ring-blue-400' : ''
            }`}
            onClick={() => onTemplateChange(template.id)}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-white">{template.name}</h4>
              {selectedTemplate === template.id && (
                <Check className="text-blue-400" size={20} />
              )}
            </div>
            <p className="text-gray-300 text-sm mb-3">{template.description}</p>
            <div className="bg-gray-900 p-2 rounded text-xs text-gray-300 font-mono">
              {template.preview}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector