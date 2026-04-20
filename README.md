# AI Resume Builder

**AI-powered resume builder built with React, Vite & Express**  
Create, customise and download professional-looking CVs in just a few minutes.

## 🚀 Live Demo  
[Visit the app](https://ai-resume-builder-iota-one.vercel.app)

## 🧰 Tech Stack  
- **Frontend:** React, Vite, TailwindCSS  
- **Backend:** Node.js, Express  
- **Deployment:** Vercel  
- **Features:**  
  - Rich form for personal info, experience, projects, education  
  - Multiple templates for different styles  
  - Export to PDF/download support
  - Live link of resume
  - Fully responsive and free to use  

## 🧩 Setup & Installation

### Project layout
```text
Resume-Builder/
├── client/   # React + Vite frontend
├── server/   # Express + MongoDB backend
└── package.json  # Root scripts for running both apps
```

### 1. Clone the repo  
```bash
git clone https://github.com/AdarshSugandhe/Resume-Builder.git
cd Resume-Builder
```
### 2. Install dependencies
```bash
# in root folder if monorepo or split accordingly
cd client && npm install
cd ../server && npm install
```
### 3. Environment variables
Create a .env file in the server folder:
```bash
PORT=3000
MONGODB_URI=<your mongo uri>
JWT_SECRET=<your jwt secret>
IMAGEKIT_PRIVATE_KEY=<your imagekit key>
IMAGEKIT_PUBLIC_KEY=<optional imagekit public key>
IMAGEKIT_URL_ENDPOINT=<optional imagekit url endpoint>
OPENAI_API_KEY=<openai or openrouter api key>
OPENROUTER_API_KEY=<optional alias for openrouter api key>
OPENAI_BASE_URL=<openai base url or https://openrouter.ai/api/v1>
OPENROUTER_BASE_URL=<optional alias for openrouter base url>
OPENAI_MODEL="gemini-2.5-flash"
```
Create a .env file in the client folder:
```bash
VITE_BASE_URL=http://localhost:3000
```
### 4. Run locally
```bash
# Client
cd client
npm run dev

# Server
cd ../server
npm run server
```

### 5. Run from the root folder
After installing dependencies in the root once, you can use:
```bash
npm run dev:client
npm run dev:server
npm run dev
```

Use `npm run dev` when you want both apps running together from the root.

