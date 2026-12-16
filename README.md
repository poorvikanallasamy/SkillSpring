# SkillSpring
### Smart Career Skill Gap & Learning Roadmap Planner

## About the Project
SkillSpring is a web application that helps students identify skill gaps based on their selected career path. It allows users to track learned skills, monitor progress, and access learning resources through a personalized roadmap.

## Features
- User registration and login
- Multiple career path selection
- Career-based skill recommendations
- Skill gap identification
- Individual skill progress tracking
- Personalized learning roadmap
- Curated learning resources
- User-specific skill data storage

## Technologies Used
- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT and bcryptjs

## Project Structure
- `frontend/` – React application
- `backend/` – Express server and API
- `.gitignore` – Files excluded from Git

## How to Run the Project

### 1. Backend Setup
Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder with your own MongoDB connection string and settings:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

### 2. Frontend Setup
Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173/`.

## Security
Environment variables and secret credentials must never be uploaded to GitHub.

## Future Enhancements
- More career paths and skill categories
- Improved learning recommendations
- Additional progress analytics