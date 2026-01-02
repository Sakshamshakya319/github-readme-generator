# GitHub README Generator

A professional README generator that creates stunning, well-structured README files for your GitHub repositories. Built with React, Node.js, and MongoDB.

## Features

- 🎨 Professional templates used by top developers
- ⚡ Fast and intuitive form-based interface
- 📱 Responsive design that works on all devices
- 🔒 Privacy-focused - files auto-delete after 24 hours
- 📥 Instant download and copy functionality
- 🎯 Live preview with markdown rendering

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with auto-expiring documents
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB database
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/github-readme-generator.git
cd github-readme-generator
```

2. Install dependencies for all packages
```bash
npm run install-all
```

3. Set up environment variables
```bash
# Copy the example env file in server directory
cp server/.env.example server/.env
# Add your MongoDB connection string
```

4. Start the development server
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (frontend) and `http://localhost:5000` (backend).

## Deployment on Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `MONGODB_URI`: Your MongoDB connection string
4. Deploy!

The `vercel.json` configuration handles both frontend and backend deployment.

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   └── ...
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   └── index.js          # Server entry point
├── vercel.json           # Vercel deployment config
└── package.json          # Root package.json
```

## API Endpoints

- `POST /api/readme/generate` - Generate a new README
- `GET /api/readme/:id` - Get README by ID
- `GET /api/readme/:id/download` - Download README file

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Privacy

All generated READMEs are automatically deleted after 24 hours to ensure user privacy.