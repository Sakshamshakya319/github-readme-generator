// Technology icons mapping
const getTechIcon = (tech) => {
  const techName = tech.toLowerCase().trim()
  const iconMap = {
    // Frontend
    'react': 'https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB',
    'vue': 'https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D',
    'angular': 'https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white',
    'svelte': 'https://img.shields.io/badge/Svelte-4A4A55?style=for-the-badge&logo=svelte&logoColor=FF3E00',
    'next.js': 'https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white',
    'nextjs': 'https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white',
    'nuxt': 'https://img.shields.io/badge/Nuxt-002E3B?style=for-the-badge&logo=nuxtdotjs&logoColor=#00DC82',
    'gatsby': 'https://img.shields.io/badge/Gatsby-%23663399.svg?style=for-the-badge&logo=gatsby&logoColor=white',
    
    // Backend
    'node.js': 'https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white',
    'nodejs': 'https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white',
    'express': 'https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white',
    'express.js': 'https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white',
    'fastapi': 'https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi',
    'django': 'https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white',
    'flask': 'https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white',
    'spring': 'https://img.shields.io/badge/Spring-6DB33F?style=for-the-badge&logo=spring&logoColor=white',
    'laravel': 'https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white',
    'ruby on rails': 'https://img.shields.io/badge/Ruby_on_Rails-CC0000?style=for-the-badge&logo=ruby-on-rails&logoColor=white',
    'asp.net': 'https://img.shields.io/badge/.NET-5C2D91?style=for-the-badge&logo=.net&logoColor=white',
    
    // Languages
    'javascript': 'https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black',
    'typescript': 'https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white',
    'python': 'https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white',
    'java': 'https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white',
    'c++': 'https://img.shields.io/badge/C%2B%2B-00599C?style=for-the-badge&logo=c%2B%2B&logoColor=white',
    'c#': 'https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white',
    'go': 'https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white',
    'rust': 'https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white',
    'php': 'https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white',
    'ruby': 'https://img.shields.io/badge/Ruby-CC342D?style=for-the-badge&logo=ruby&logoColor=white',
    'swift': 'https://img.shields.io/badge/Swift-FA7343?style=for-the-badge&logo=swift&logoColor=white',
    'kotlin': 'https://img.shields.io/badge/Kotlin-0095D5?&style=for-the-badge&logo=kotlin&logoColor=white',
    
    // Databases
    'mongodb': 'https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white',
    'mysql': 'https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white',
    'postgresql': 'https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white',
    'sqlite': 'https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white',
    'redis': 'https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white',
    'firebase': 'https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white',
    'supabase': 'https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white',
    
    // Cloud & DevOps
    'aws': 'https://img.shields.io/badge/Amazon_AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white',
    'azure': 'https://img.shields.io/badge/Microsoft_Azure-0089D0?style=for-the-badge&logo=microsoft-azure&logoColor=white',
    'gcp': 'https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white',
    'docker': 'https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white',
    'kubernetes': 'https://img.shields.io/badge/Kubernetes-326ce5.svg?&style=for-the-badge&logo=kubernetes&logoColor=white',
    'vercel': 'https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white',
    'netlify': 'https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white',
    'heroku': 'https://img.shields.io/badge/Heroku-430098?style=for-the-badge&logo=heroku&logoColor=white',
    
    // CSS & Styling
    'css3': 'https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white',
    'html5': 'https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white',
    'sass': 'https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white',
    'tailwind': 'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white',
    'tailwindcss': 'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white',
    'bootstrap': 'https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white',
    'material-ui': 'https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white',
    'styled-components': 'https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white',
    
    // Tools & Others
    'git': 'https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white',
    'github': 'https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white',
    'vscode': 'https://img.shields.io/badge/Visual_Studio_Code-0078D4?style=for-the-badge&logo=visual%20studio%20code&logoColor=white',
    'figma': 'https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white',
    'postman': 'https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white',
    'webpack': 'https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black',
    'vite': 'https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white',
    'eslint': 'https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white',
    'prettier': 'https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black',
    
    // Testing
    'jest': 'https://img.shields.io/badge/Jest-323330?style=for-the-badge&logo=Jest&logoColor=white',
    'cypress': 'https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white',
    'selenium': 'https://img.shields.io/badge/Selenium-43B02A?style=for-the-badge&logo=Selenium&logoColor=white',
    
    // Mobile
    'react native': 'https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB',
    'flutter': 'https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white',
    'ionic': 'https://img.shields.io/badge/Ionic-3880FF?style=for-the-badge&logo=ionic&logoColor=white',
    
    // Package Managers
    'npm': 'https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white',
    'yarn': 'https://img.shields.io/badge/Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white',
    'pnpm': 'https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white'
  }
  
  return iconMap[techName] || null
}

export const generateReadmeContent = (data) => {
  const {
    projectName,
    description,
    installation,
    usage,
    features,
    technologies,
    author,
    email,
    github,
    linkedin,
    website,
    license,
    contributing,
    acknowledgments,
    template = 'professional'
  } = data

  switch (template) {
    case 'creative':
      return generateCreativeTemplate(data)
    case 'minimal':
      return generateMinimalTemplate(data)
    default:
      return generateProfessionalTemplate(data)
  }
}

const generateProfessionalTemplate = (data) => {
  const {
    projectName,
    description,
    installation,
    usage,
    features,
    technologies,
    author,
    email,
    github,
    linkedin,
    website,
    license,
    contributing,
    acknowledgments
  } = data

  let readme = `<div align="center">\n\n`
  readme += `# ${projectName}\n\n`
  
  // Add project badges
  readme += `<p>\n`
  if (license) {
    readme += `  <img src="https://img.shields.io/badge/License-${license}-blue.svg" alt="License">\n`
  }
  readme += `  <img src="https://img.shields.io/badge/Made%20with-❤️-red.svg" alt="Made with love">\n`
  if (github) {
    readme += `  <img src="https://img.shields.io/github/stars/${github}/${projectName.toLowerCase().replace(/\s+/g, '-')}?style=social" alt="GitHub stars">\n`
  }
  readme += `</p>\n\n`
  readme += `</div>\n\n`

  // Description
  if (description) {
    readme += `## 📋 Description\n\n${description}\n\n`
  }

  // Technologies with beautiful icons
  if (technologies) {
    readme += `## 🛠️ Built With\n\n`
    readme += `<div align="center">\n\n`
    
    const techList = technologies.split(',').map(tech => tech.trim())
    const techIcons = []
    
    techList.forEach(tech => {
      const icon = getTechIcon(tech)
      if (icon) {
        techIcons.push(`![${tech}](${icon})`)
      } else {
        techIcons.push(`\`${tech}\``)
      }
    })
    
    // Display icons in rows of 4
    for (let i = 0; i < techIcons.length; i += 4) {
      const row = techIcons.slice(i, i + 4)
      readme += row.join(' ') + '\n\n'
    }
    
    readme += `</div>\n\n`
  }

  // Features
  if (features) {
    readme += `## ✨ Features\n\n${features}\n\n`
  }

  // Installation
  if (installation) {
    readme += `## 🚀 Installation\n\n\`\`\`bash\n${installation}\n\`\`\`\n\n`
  }

  // Usage
  if (usage) {
    readme += `## 💻 Usage\n\n${usage}\n\n`
  }

  // Screenshots section
  readme += `## 📸 Screenshots\n\n`
  readme += `<div align="center">\n`
  readme += `  <img src="https://via.placeholder.com/800x400/667eea/ffffff?text=Add+Your+Screenshots+Here" alt="Screenshot 1" width="45%">\n`
  readme += `  <img src="https://via.placeholder.com/800x400/764ba2/ffffff?text=Add+Your+Screenshots+Here" alt="Screenshot 2" width="45%">\n`
  readme += `</div>\n\n`

  // Contributing
  if (contributing) {
    readme += `## 🤝 Contributing\n\n${contributing}\n\n`
  } else {
    readme += `## 🤝 Contributing\n\n`
    readme += `Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.\n\n`
    readme += `1. Fork the Project\n`
    readme += `2. Create your Feature Branch (\`git checkout -b feature/AmazingFeature\`)\n`
    readme += `3. Commit your Changes (\`git commit -m 'Add some AmazingFeature'\`)\n`
    readme += `4. Push to the Branch (\`git push origin feature/AmazingFeature\`)\n`
    readme += `5. Open a Pull Request\n\n`
  }

  // License
  if (license) {
    readme += `## 📄 License\n\n`
    readme += `Distributed under the ${license} License. See \`LICENSE\` for more information.\n\n`
  }

  // Contact with beautiful styling
  if (author || email || github || linkedin || website) {
    readme += `## 📞 Contact\n\n`
    readme += `<div align="center">\n\n`
    
    if (author) {
      readme += `**${author}**\n\n`
    }
    
    const contactLinks = []
    
    if (email) {
      contactLinks.push(`[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:${email})`)
    }
    
    if (github) {
      contactLinks.push(`[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/${github})`)
    }
    
    if (linkedin) {
      contactLinks.push(`[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://${linkedin})`)
    }
    
    if (website) {
      contactLinks.push(`[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)](${website})`)
    }
    
    readme += contactLinks.join(' ') + '\n\n'
    readme += `</div>\n\n`
  }

  // Acknowledgments
  if (acknowledgments) {
    readme += `## 🙏 Acknowledgments\n\n${acknowledgments}\n\n`
  }

  // Stats section
  if (github) {
    readme += `## 📊 GitHub Stats\n\n`
    readme += `<div align="center">\n\n`
    readme += `![GitHub Stats](https://github-readme-stats.vercel.app/api?username=${github}&show_icons=true&theme=radical)\n\n`
    readme += `![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=${github}&layout=compact&theme=radical)\n\n`
    readme += `</div>\n\n`
  }

  // Footer with animation
  readme += `---\n\n`
  readme += `<div align="center">\n\n`
  readme += `### Show some ❤️ by starring this repository!\n\n`
  readme += `![Made with love](https://forthebadge.com/images/badges/built-with-love.svg)\n`
  readme += `![Powered by coffee](https://forthebadge.com/images/badges/powered-by-coffee.svg)\n\n`
  readme += `**[⬆ Back to Top](#${projectName.toLowerCase().replace(/\s+/g, '-')})**\n\n`
  readme += `</div>`

  return readme
}

const generateCreativeTemplate = (data) => {
  const {
    projectName,
    description,
    installation,
    usage,
    features,
    technologies,
    author,
    email,
    github,
    linkedin,
    website,
    license,
    contributing,
    acknowledgments
  } = data

  let readme = `<div align="center">\n\n`
  readme += `<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=32&duration=2800&pause=2000&color=A855F7&center=true&vCenter=true&width=940&lines=Welcome+to+${projectName.replace(/\s+/g, '+')}!;Let's+build+something+amazing+together!" alt="Typing SVG" />\n\n`
  readme += `# 🚀 ${projectName}\n\n`
  
  // Animated badges
  readme += `<p>\n`
  readme += `  <img src="https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge" alt="Status">\n`
  if (license) {
    readme += `  <img src="https://img.shields.io/badge/License-${license}-blue?style=for-the-badge" alt="License">\n`
  }
  readme += `  <img src="https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge" alt="Made with love">\n`
  readme += `  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge" alt="PRs Welcome">\n`
  readme += `</p>\n\n`

  // Wave animation
  readme += `<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">\n\n`
  readme += `</div>\n\n`

  // Description with emojis
  if (description) {
    readme += `## 🌟 What's This About?\n\n`
    readme += `${description}\n\n`
    readme += `<div align="center">\n`
    readme += `  <img src="https://media.giphy.com/media/M9gbBd9nbDrOTu1Mqx/giphy.gif" width="100">\n`
    readme += `</div>\n\n`
  }

  // Tech stack with beautiful icons
  if (technologies) {
    readme += `## 🛠️ Tech Stack\n\n`
    readme += `<div align="center">\n\n`
    
    const techList = technologies.split(',').map(tech => tech.trim())
    const techRows = []
    
    techList.forEach(tech => {
      const icon = getTechIcon(tech)
      if (icon) {
        techRows.push(`![${tech}](${icon})`)
      }
    })
    
    // Display in rows of 3 for creative template
    for (let i = 0; i < techRows.length; i += 3) {
      const row = techRows.slice(i, i + 3)
      readme += row.join('&nbsp;&nbsp;&nbsp;') + '\n\n'
    }
    
    readme += `</div>\n\n`
  }

  // Features with cool styling
  if (features) {
    readme += `## ✨ Features That'll Blow Your Mind\n\n`
    readme += `<div align="center">\n\n`
    readme += `| 🎯 Feature | 📝 Description |\n`
    readme += `|------------|----------------|\n`
    
    const featureLines = features.split('\n').filter(line => line.trim())
    featureLines.forEach((feature, index) => {
      const cleanFeature = feature.replace(/^[-*]\s*/, '').trim()
      const emojis = ['🚀', '⚡', '🎨', '🔥', '💎', '🌈', '⭐', '🎪']
      const emoji = emojis[index % emojis.length]
      readme += `| ${emoji} | ${cleanFeature} |\n`
    })
    
    readme += `\n</div>\n\n`
  }

  // Installation with style
  if (installation) {
    readme += `## 🚀 Quick Start\n\n`
    readme += `<div align="center">\n\n`
    readme += `### Ready to dive in? Let's get you set up! 🏊‍♂️\n\n`
    readme += `</div>\n\n`
    readme += `\`\`\`bash\n${installation}\n\`\`\`\n\n`
    readme += `<div align="center">\n`
    readme += `  <img src="https://media.giphy.com/media/LnQjpWaON8nhr21vNW/giphy.gif" width="60">\n`
    readme += `  <em>Installing dependencies...</em>\n`
    readme += `</div>\n\n`
  }

  // Usage
  if (usage) {
    readme += `## 💻 How to Use\n\n`
    readme += `${usage}\n\n`
  }

  // Demo section
  readme += `## 🎬 Demo\n\n`
  readme += `<div align="center">\n\n`
  readme += `### 🌐 Live Demo\n`
  readme += `[![Live Demo](https://img.shields.io/badge/Demo-Live-brightgreen?style=for-the-badge&logo=vercel)](https://your-demo-link.com)\n\n`
  readme += `### 📱 Screenshots\n`
  readme += `<img src="https://via.placeholder.com/600x300/667eea/ffffff?text=🚀+Your+Amazing+Project" alt="Demo" width="80%">\n\n`
  readme += `</div>\n\n`

  // Contributing with fun
  if (contributing) {
    readme += `## 🤝 Join the Fun!\n\n${contributing}\n\n`
  } else {
    readme += `## 🤝 Want to Contribute?\n\n`
    readme += `<div align="center">\n\n`
    readme += `We'd love your help! Here's how you can contribute:\n\n`
    readme += `</div>\n\n`
    readme += `1. 🍴 Fork it!\n`
    readme += `2. 🌟 Create your feature branch: \`git checkout -b my-new-feature\`\n`
    readme += `3. 💫 Commit your changes: \`git commit -am 'Add some feature'\`\n`
    readme += `4. 🚀 Push to the branch: \`git push origin my-new-feature\`\n`
    readme += `5. 🎉 Submit a pull request!\n\n`
  }

  // License
  if (license) {
    readme += `## 📄 License\n\n`
    readme += `<div align="center">\n\n`
    readme += `This project is licensed under the ${license} License - see the [LICENSE](LICENSE) file for details.\n\n`
    readme += `![License](https://img.shields.io/badge/License-${license}-blue?style=for-the-badge)\n\n`
    readme += `</div>\n\n`
  }

  // Contact section with social links
  if (author || email || github || linkedin || website) {
    readme += `## 📞 Let's Connect!\n\n`
    readme += `<div align="center">\n\n`
    
    if (author) {
      readme += `### 👨‍💻 ${author}\n\n`
    }
    
    readme += `<p>\n`
    
    if (email) {
      readme += `<a href="mailto:${email}"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>\n`
    }
    
    if (github) {
      readme += `<a href="https://github.com/${github}"><img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>\n`
    }
    
    if (linkedin) {
      readme += `<a href="https://${linkedin}"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>\n`
    }
    
    if (website) {
      readme += `<a href="${website}"><img src="https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Website"></a>\n`
    }
    
    readme += `</p>\n\n`
    readme += `</div>\n\n`
  }

  // Acknowledgments
  if (acknowledgments) {
    readme += `## 🙏 Special Thanks\n\n${acknowledgments}\n\n`
  }

  // GitHub stats
  if (github) {
    readme += `## 📊 GitHub Stats\n\n`
    readme += `<div align="center">\n\n`
    readme += `<img src="https://github-readme-stats.vercel.app/api?username=${github}&show_icons=true&theme=tokyonight&hide_border=true&count_private=true" alt="GitHub Stats" width="48%">\n`
    readme += `<img src="https://github-readme-streak-stats.herokuapp.com/?user=${github}&theme=tokyonight&hide_border=true" alt="GitHub Streak" width="48%">\n\n`
    readme += `<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${github}&theme=tokyonight&hide_border=true&layout=compact" alt="Top Languages" width="48%">\n`
    readme += `<img src="https://github-readme-activity-graph.vercel.app/graph?username=${github}&theme=tokyo-night&hide_border=true" alt="Activity Graph" width="48%">\n\n`
    readme += `</div>\n\n`
  }

  // Footer with animations
  readme += `---\n\n`
  readme += `<div align="center">\n\n`
  readme += `<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&size=20&duration=3000&pause=1000&color=A855F7&center=true&vCenter=true&width=600&lines=Thanks+for+visiting!;Don't+forget+to+⭐+this+repo;Happy+Coding!+🚀" alt="Typing SVG" />\n\n`
  readme += `<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=100&section=footer" alt="Footer">\n\n`
  readme += `</div>`

  return readme
}

const generateMinimalTemplate = (data) => {
  const {
    projectName,
    description,
    installation,
    usage,
    features,
    technologies,
    author,
    email,
    github,
    license
  } = data

  let readme = `# ${projectName}\n\n`

  if (description) {
    readme += `${description}\n\n`
  }

  if (technologies) {
    readme += `## Technologies\n\n${technologies}\n\n`
  }

  if (installation) {
    readme += `## Installation\n\n\`\`\`\n${installation}\n\`\`\`\n\n`
  }

  if (usage) {
    readme += `## Usage\n\n${usage}\n\n`
  }

  if (features) {
    readme += `## Features\n\n${features}\n\n`
  }

  if (license) {
    readme += `## License\n\n${license}\n\n`
  }

  if (author) {
    readme += `## Author\n\n${author}`
    if (email) {
      readme += ` - ${email}`
    }
    if (github) {
      readme += ` - [@${github}](https://github.com/${github})`
    }
    readme += '\n'
  }

  return readme
}