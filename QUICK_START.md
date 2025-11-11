# 🚀 Quick Start Guide

Follow these steps to get the construction company website up and running:

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Edit .env with your MongoDB connection string and JWT secret

# Seed sample data (optional - creates admin user and sample data)
node scripts/seedData.js

# Start the backend server
npm start
# or for development with auto-reload:
npm run dev
```

**Backend will run on:** `http://localhost:5000`

### 2. Frontend Setup

Open a **new terminal**:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm run dev
```

**Frontend will run on:** `http://localhost:5173`

### 3. Access the Website

1. Open your browser and go to: `http://localhost:5173`
2. Browse the website pages:
   - Home
   - About
   - Services
   - Projects
   - Contact

### 4. Access Admin Panel

1. Go to: `http://localhost:5173/admin/login`
2. Login with:
   - **Username:** `admin`
   - **Password:** `admin123`

3. From the admin dashboard, you can:
   - Manage Services
   - Manage Projects
   - Manage Team Members
   - View Contact Inquiries

## 📝 Important Notes

### MongoDB Connection

**Local MongoDB:**
- Make sure MongoDB is running locally
- Use: `mongodb://localhost:27017/construction`

**MongoDB Atlas:**
- Create a cluster on MongoDB Atlas
- Get your connection string
- Replace `MONGODB_URI` in backend `.env` file

### Environment Variables

**Backend `.env` file:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/construction
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend `.env` file (optional):**
```env
VITE_API_URL=http://localhost:5000/api
```

### Default Admin Credentials

- **Username:** `admin`
- **Password:** `admin123`

⚠️ **Change these in production!**

## 🎯 What's Included

✅ Full MERN stack application
✅ Premium UI with glassmorphism and animations
✅ Responsive design for all devices
✅ Admin panel with CRUD operations
✅ JWT authentication with httpOnly cookies
✅ Contact form that saves to MongoDB
✅ Image lightbox for projects gallery
✅ WhatsApp floating button
✅ Google Maps embed

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access if using Atlas

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that backend server is running

### Port Already in Use
- Change `PORT` in backend `.env`
- Update `VITE_API_URL` in frontend `.env` accordingly

## 📚 Next Steps

1. Customize the content in the admin panel
2. Update WhatsApp number in `frontend/src/components/WhatsAppButton.tsx`
3. Update Google Maps embed URL in `frontend/src/pages/Contact.tsx`
4. Change admin password in production
5. Deploy to your preferred hosting platform

## 🎉 You're All Set!

The website is now running. Start customizing and adding your content through the admin panel!


