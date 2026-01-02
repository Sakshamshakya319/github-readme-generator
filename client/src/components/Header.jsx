import React from 'react'
import { Link } from 'react-router-dom'
import { Github, FileText } from 'lucide-react'

const Header = () => {
  return (
    <header className="glass-effect shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-blue-200 transition-colors">
            <FileText size={32} />
            <span className="text-2xl font-bold">README Generator</span>
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-blue-200 transition-colors font-medium">
              Home
            </Link>
            <Link to="/generator" className="text-white hover:text-blue-200 transition-colors font-medium">
              Generator
            </Link>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-white hover:text-blue-200 transition-colors"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header