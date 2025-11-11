# Premium Construction Company Website - MERN Stack

A full-stack premium construction company website built with MERN stack (MongoDB, Express, React, Node.js) featuring a beautiful UI with glassmorphism, animations, and a complete admin panel.

## 🚀 Features

### Frontend
- ✅ Modern UI with glassmorphism effects, gradients, and smooth animations
- ✅ Responsive design for all devices
- ✅ Framer Motion animations
- ✅ React Router DOM for navigation
- ✅ React Hook Form + Zod validation
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling

### Backend
- ✅ Express.js REST API
- ✅ MongoDB with Mongoose
- ✅ JWT authentication with httpOnly cookies
- ✅ Protected admin routes
- ✅ CRUD operations for all entities

### Pages
- ✅ Home page with hero section, services preview, about preview, and projects preview
- ✅ About/Team page with mission, vision, and team members
- ✅ Services page with service cards
- ✅ Projects/Gallery page with lightbox image viewer
- ✅ Contact page with form and Google Maps embed
- ✅ WhatsApp floating button

### Admin Panel
- ✅ Admin login page
- ✅ Admin dashboard with statistics
- ✅ CRUD for Services
- ✅ CRUD for Projects (with image upload URL)
- ✅ CRUD for Team members
- ✅ View and manage contact form submissions (inquiries)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## 🛠️ Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Construc
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Edit the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/construction
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Note:** 
- If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string
- Change `JWT_SECRET` to a secure random string

### Step 3: Seed Sample Data (Optional)

Run the seed script to populate the database with sample data:

```bash
node scripts/seedData.js
```

This will create:
- Admin user (username: `admin`, password: `admin123`)
- Sample services
- Sample projects
- Sample team members

### Step 4: Start the Backend Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Step 5: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults are set):
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 6: Start the Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🎯 Usage

### Accessing the Website

1. Open your browser and navigate to `http://localhost:5173`
2. Browse through the pages:
   - Home
   - About
   - Services
   - Projects
   - Contact

### Admin Panel Access

1. Navigate to `http://localhost:5173/admin/login`
2. Login with default credentials:
   - Username: `admin`
   - Password: `admin123`

**⚠️ Important:** Change the default admin password in production!

3. After login, you'll be redirected to the admin dashboard
4. From the dashboard, you can:
   - Manage Services
   - Manage Projects
   - Manage Team Members
   - View and manage Contact Inquiries

## 📁 Project Structure

```
Construc/
├── backend/
│   ├── models/          # Mongoose models
│   │   ├── User.js
│   │   ├── Service.js
│   │   ├── Project.js
│   │   ├── Team.js
│   │   └── Inquiry.js
│   ├── routes/          # Express routes
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── projects.js
│   │   ├── team.js
│   │   └── inquiries.js
│   ├── middleware/     # Express middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── scripts/         # Utility scripts
│   │   └── seedData.js
│   ├── server.js        # Express server entry point
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── WhatsAppButton.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── pages/       # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Contact.tsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.tsx
│   │   │       ├── AdminDashboard.tsx
│   │   │       ├── AdminServices.tsx
│   │   │       ├── AdminProjects.tsx
│   │   │       ├── AdminTeam.tsx
│   │   │       └── AdminInquiries.tsx
│   │   ├── hooks/       # Custom React hooks
│   │   │   └── useAuth.ts
│   │   ├── utils/       # Utility functions
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
└── README.md
```

## 🔧 Configuration

### MongoDB Connection

**Local MongoDB:**
- Ensure MongoDB is running locally
- Use: `mongodb://localhost:27017/construction`

**MongoDB Atlas:**
- Create a cluster on MongoDB Atlas
- Get your connection string
- Replace `MONGODB_URI` in `.env` with your Atlas connection string

### Environment Variables

**Backend (.env):**
- `PORT`: Backend server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens (use a strong random string)
- `NODE_ENV`: Environment (development/production)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:5173)

**Frontend (.env):**
- `VITE_API_URL`: Backend API URL (default: http://localhost:5000/api)

## 🎨 Customization

### Changing Colors

Edit `frontend/tailwind.config.js` to customize the color scheme.

### Adding New Services/Projects

Use the admin panel to add new services, projects, and team members.

### WhatsApp Button

Edit `frontend/src/components/WhatsAppButton.tsx` to update the phone number.

### Google Maps

Edit `frontend/src/pages/Contact.tsx` to update the Google Maps embed URL.

## 🐛 Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running
- Check your connection string in `.env`
- Verify network access if using MongoDB Atlas

### CORS Errors

- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that the backend server is running

### Port Already in Use

- Change the `PORT` in backend `.env`
- Update `VITE_API_URL` in frontend `.env` accordingly

### Build Errors

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (should be v18+)

## 📝 API Endpoints

### Public Endpoints
- `GET /api/services` - Get all services
- `GET /api/projects` - Get all projects
- `GET /api/team` - Get all team members
- `POST /api/inquiries` - Submit contact form

### Protected Endpoints (Require Authentication)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/me` - Check auth status
- `POST /api/services` - Create service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/team` - Create team member
- `PUT /api/team/:id` - Update team member
- `DELETE /api/team/:id` - Delete team member
- `GET /api/inquiries` - Get all inquiries
- `PUT /api/inquiries/:id` - Update inquiry status
- `DELETE /api/inquiries/:id` - Delete inquiry

## 🚀 Production Deployment

### Backend
1. Set `NODE_ENV=production` in `.env`
2. Use a strong `JWT_SECRET`
3. Update `FRONTEND_URL` to your production frontend URL
4. Deploy to services like Heroku, Railway, or AWS

### Frontend
1. Build the project: `npm run build`
2. Deploy the `dist` folder to services like Vercel, Netlify, or AWS S3

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for premium construction companies

---

**Need Help?** Check the troubleshooting section or open an issue on GitHub.


