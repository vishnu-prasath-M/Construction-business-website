# Backend API - Construction Company Website

Express.js backend server for the construction company website.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb+srv://Bennu:nexoratech@bennuprojects.mmhq9xr.mongodb.net/?appName=Bennuprojects
JWT_SECRET=mykeyis8925
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

3. Seed sample data (optional):
```bash
node scripts/seedData.js
```

4. Start server:
```bash
npm start
# or for development
npm run dev
```

## Default Admin Credentials

- Username: `admin`
- Password: `admin123`

**⚠️ Change these in production!**


