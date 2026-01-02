import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'

const popularTechs = [
  'React', 'Node.js', 'JavaScript', 'TypeScript', 'Python', 'MongoDB',
  'Express', 'Next.js', 'Vue', 'Angular', 'MySQL', 'PostgreSQL',
  'Docker', 'AWS', 'Firebase', 'Tailwind CSS', 'Bootstrap', 'Git',
  'Vite', 'Webpack', 'Jest', 'Cypress', 'Flutter', 'React Native'
]

const TechSelector = ({ selectedTechs, onTechChange }) => {
  const [customTech, setCustomTech] = useState('')
  
  const handleTechToggle = (tech) => {
    const techArray = selectedTechs ? selectedTechs.split(',').map(t => t.trim()) : []
    
    if (techArray.includes(tech)) {
      const newTechs = techArray.filter(t => t !== tech)
      onTechChange(newTechs.join(', '))
    } else {
      const newTechs = [...techArray, tech]
      onTechChange(newTechs.join(', '))
    }
  }
  
  const handleCustomTechAdd = () => {
    if (customTech.trim()) {
      const techArray = selectedTechs ? selectedTechs.split(',').map(t => t.trim()) : []
      if (!techArray.includes(customTech.trim())) {
        const newTechs = [...techArray, customTech.trim()]
        onTechChange(newTechs.join(', '))
      }
      setCustomTech('')
    }
  }
  
  const selectedArray = selectedTechs ? selectedTechs.split(',').map(t => t.trim()) : []
  
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2 text-white">Popular Technologies</label>
        <div className="flex flex-wrap gap-2">
          {popularTechs.map(tech => (
            <button
              key={tech}
              type="button"
              onClick={() => handleTechToggle(tech)}
              className={`px-3 py-1 rounded-full text-sm transition-all duration-200 ${
                selectedArray.includes(tech)
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2 text-white">Add Custom Technology</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={customTech}
            onChange={(e) => setCustomTech(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCustomTechAdd()}
            className="flex-1 input-field text-gray-900"
            placeholder="Enter technology name"
          />
          <button
            type="button"
            onClick={handleCustomTechAdd}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TechSelector