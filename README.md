# Full-Stack Role-Based Authentication App

A complete full-stack web application built with **Node.js/Express**, **Next.js**, **PostgreSQL**, and **Prisma**. Features secure JWT-based authentication with role-based access control (RBAC) for Admin and User roles.

## 📋 Features

### Core Features
- **Role-Based Authentication**: Signup with role selection (User or Admin)
- **Secure Authentication**: JWT tokens + bcrypt password hashing
- **Protected Routes**: Dashboard only accessible to authenticated users
- **Role-Based Dashboards**: Different UI and features for Admin vs User roles
- **User Dashboard**: Create, read, update, and delete personal items
- **Admin Dashboard**: View all users' items and system statistics

### Optional Enhancements Included
- ✅ **CRUD Operations**: Full create, read, update, delete functionality for items
- ✅ **Logout Functionality**: Secure logout with token cleanup
- ✅ **Form Validation**: Input validation on both frontend and backend
- ✅ **Data Display**: Admin can view all items with user information
- ✅ **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- ✅ **Error Handling**: Comprehensive error handling and user feedback

## 🏗️ Tech Stack

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcrypt for password hashing
- **Additional**: CORS, Helmet for security headers

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **UI Library**: shadcn/ui + Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Fetch API

## 📁 Project Structure

\`\`\`
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.ts           # Environment configuration
│   │   ├── middleware/
│   │   │   └── auth.ts          # JWT verification & role checking
│   │   ├── routes/
│   │   │   ├── auth.ts          # Authentication endpoints
│   │   │   └── items.ts         # Item CRUD endpoints
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript interfaces
│   │   └── index.ts             # Main server file
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   ├── .env.example             # Environment template
│   └── package.json
│
├── app/
│   ├── login/
│   │   └── page.tsx             # Login page
│   ├── signup/
│   │   └── page.tsx             # Signup page
│   ├── dashboard/
│   │   └── page.tsx             # Protected dashboard
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
│
├── components/
│   ├── auth/
│   │   ├── login-form.tsx       # Login form component
│   │   └── signup-form.tsx      # Signup form component
│   └── dashboard/
│       ├── user-dashboard.tsx   # User dashboard component
│       └── admin-dashboard.tsx  # Admin dashboard component
│
├── context/
│   └── auth-context.tsx         # Authentication context
│
└── .env.example                 # Frontend env template
\`\`\`

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (local or cloud like Supabase/Neon)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   \`\`\`bash
   cd backend
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Setup environment variables**
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Edit `.env` with your PostgreSQL connection string:
   \`\`\`env
   DATABASE_URL=postgresql://user:password@localhost:5432/auth_db
   JWT_SECRET=your-super-secret-key-change-in-production
   JWT_EXPIRATION=7d
   NODE_ENV=development
   PORT=5000
   CORS_ORIGIN=http://localhost:3000
   \`\`\`

4. **Generate Prisma Client & Run migrations**
   \`\`\`bash
   npm run prisma:generate
   npm run prisma:migrate
   \`\`\`

5. **Start the backend server**
   \`\`\`bash
   npm run dev
   \`\`\`
   
   Server will be running on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Setup environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Edit `.env.local`:
   \`\`\`env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   \`\`\`

3. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`
   
   Frontend will be running on `http://localhost:3000`

## 🔑 API Endpoints

### Authentication Endpoints

**POST** `/auth/signup`
- Create a new user account
- **Body**: `{ email, password, name, role: "USER" | "ADMIN" }`
- **Response**: `{ success, token, user }`

**POST** `/auth/login`
- Login with email and password
- **Body**: `{ email, password }`
- **Response**: `{ success, token, user }`

**GET** `/auth/me`
- Get current user information
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `{ success, user }`

### Item Endpoints (Protected - Requires Authentication)

**GET** `/items`
- Get all items for current user
- **Headers**: `Authorization: Bearer <token>`

**POST** `/items`
- Create a new item
- **Body**: `{ title, description? }`
- **Headers**: `Authorization: Bearer <token>`

**PUT** `/items/:id`
- Update an item
- **Body**: `{ title?, description? }`
- **Headers**: `Authorization: Bearer <token>`

**DELETE** `/items/:id`
- Delete an item
- **Headers**: `Authorization: Bearer <token>`

**GET** `/items/admin/all`
- Get all items from all users (Admin only)
- **Headers**: `Authorization: Bearer <token>`

## 🔐 Authentication Flow

1. **User Signs Up**
   - Enter name, email, password, and select role
   - Password is hashed with bcrypt
   - User record created in database
   - JWT token generated and returned

2. **User Logs In**
   - Enter email and password
   - Password verified against stored hash
   - JWT token generated and stored in localStorage

3. **Protected Requests**
   - Token sent in `Authorization: Bearer <token>` header
   - Middleware verifies token signature and expiration
   - Request proceeds if valid

4. **Admin Features**
   - Admin middleware checks `user.role === "ADMIN"`
   - Access to admin-only endpoints granted
   - Can view all items and users

## 📊 Database Schema

### Users Table
\`\`\`sql
- id (PRIMARY KEY)
- email (UNIQUE)
- password (hashed)
- name
- role (USER | ADMIN)
- createdAt
- updatedAt
\`\`\`

### Items Table
\`\`\`sql
- id (PRIMARY KEY)
- title
- description
- userId (FOREIGN KEY → users.id)
- createdAt
- updatedAt
\`\`\`

## 🚢 Deployment

### Deploy Backend (Render/Railway)

#### Using Render

1. **Create Render account** and connect GitHub
2. **Create new Web Service** from your backend repository
3. **Configure environment variables**:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `JWT_SECRET`: Strong secret key
   - `CORS_ORIGIN`: Your frontend URL
4. **Build command**: `npm install && npm run prisma:generate && npm run prisma:migrate`
5. **Start command**: `npm run build && npm run start`
6. **Deploy** - Your backend URL will be provided

#### Using Railway

1. **Connect GitHub repository** to Railway
2. **Add PostgreSQL plugin**
3. **Set environment variables** in Railway dashboard
4. **Add start script** to package.json for build
5. **Deploy** automatically on push

### Deploy Frontend (Vercel)

1. **Push code to GitHub**
2. **Go to Vercel dashboard** and click "New Project"
3. **Import your repository**
4. **Add environment variable**:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL
5. **Deploy** - Vercel will automatically build and deploy
6. **Access** your app via the provided Vercel URL

### Alternative: Deploy with Docker

**Backend Dockerfile:**
\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm run prisma:generate
EXPOSE 5000
CMD ["npm", "run", "start"]
\`\`\`

**Frontend Dockerfile:**
\`\`\`dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY package*.json ./
RUN npm ci --only=production
EXPOSE 3000
CMD ["npm", "run", "start"]
\`\`\`

## 📝 Database Setup (Cloud Options)

### Option 1: Supabase (PostgreSQL)
1. Create account at supabase.com
2. Create new project
3. Get connection string from settings
4. Add to `.env`: `DATABASE_URL=postgresql://...`

### Option 2: Neon (PostgreSQL)
1. Create account at neon.tech
2. Create new project
3. Get connection string
4. Add to `.env`: `DATABASE_URL=postgresql://...`

### Option 3: Local PostgreSQL
\`\`\`bash
# macOS
brew install postgresql
brew services start postgresql

# Create database
createdb auth_db
\`\`\`

## 🔍 Security Best Practices Implemented

- ✅ **Password Hashing**: bcrypt with 10 salt rounds
- ✅ **JWT Tokens**: Secure token-based authentication
- ✅ **CORS**: Restricted to frontend origin
- ✅ **Security Headers**: Helmet middleware
- ✅ **SQL Injection Prevention**: Prisma ORM parameterized queries
- ✅ **Input Validation**: Server-side validation on all endpoints
- ✅ **Role-Based Access Control**: Middleware-based authorization
- ✅ **Token Expiration**: Automatic JWT expiration

## 📈 Optional Enhancements

### 1. Advanced Search & Filtering
\`\`\`typescript
// Add search to user dashboard
const [searchQuery, setSearchQuery] = useState("");
const filteredItems = items.filter(item =>
  item.title.toLowerCase().includes(searchQuery.toLowerCase())
);
\`\`\`

### 2. Pagination
\`\`\`typescript
// Add pagination to admin dashboard
const [page, setPage] = useState(1);
const itemsPerPage = 10;
const paginatedItems = items.slice((page - 1) * itemsPerPage, page * itemsPerPage);
\`\`\`

### 3. Email Verification
- Send verification email on signup
- Verify email before account activation

### 4. Rate Limiting
\`\`\`bash
npm install express-rate-limit
\`\`\`

### 5. Refresh Tokens
- Implement refresh token rotation
- Extend JWT expiration logic

### 6. Two-Factor Authentication
- Add TOTP-based 2FA
- SMS verification option

### 7. Audit Logging
- Log all authentication events
- Track user activities

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📄 License

MIT License - see LICENSE file for details

## 📞 Support

For issues or questions:
1. Check the GitHub Issues page
2. Review the inline code comments
3. Consult the deployment logs

## 🎯 Next Steps

After deployment:
1. Set up a custom domain
2. Enable HTTPS (automatic on Vercel)
3. Setup monitoring and logging
4. Implement additional security measures
5. Scale infrastructure as needed

---

**Built with ❤️ using modern web technologies**
