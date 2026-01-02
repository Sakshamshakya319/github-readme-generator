import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Users, Download } from 'lucide-react'

const Home = () => {
  return (
    <div className="text-center text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Create Professional
          <span className="block bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
            GitHub READMEs
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Generate stunning, professional README files that make your repositories stand out. 
          Used by thousands of developers worldwide.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link to="/generator" className="btn-primary inline-flex items-center justify-center">
            Start Creating
            <ArrowRight className="ml-2" size={20} />
          </Link>
          
          <button className="glass-effect text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300">
            View Examples
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="glass-effect p-6 rounded-xl text-center">
            <Star className="mx-auto mb-4 text-yellow-400" size={48} />
            <h3 className="text-xl font-semibold mb-2">Professional Templates</h3>
            <p className="text-gray-300">Choose from beautifully designed templates used by top developers</p>
          </div>
          
          <div className="glass-effect p-6 rounded-xl text-center">
            <Users className="mx-auto mb-4 text-blue-400" size={48} />
            <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
            <p className="text-gray-300">Simple form-based interface that generates perfect READMEs in minutes</p>
          </div>
          
          <div className="glass-effect p-6 rounded-xl text-center">
            <Download className="mx-auto mb-4 text-green-400" size={48} />
            <h3 className="text-xl font-semibold mb-2">Instant Download</h3>
            <p className="text-gray-300">Download your README instantly and add it to your repository</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home