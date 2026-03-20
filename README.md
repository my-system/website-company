# TRAE Website Company

A modern web application built with Next.js 16, React 19, and TailwindCSS.

## 🚀 Features

- **Authentication**: Google OAuth & Email/Password login
- **Role-Based Access Control**: Admin, Moderator, Developer, User roles
- **Admin Dashboard**: User management and system analytics
- **Responsive Design**: Mobile-first with TailwindCSS
- **TypeScript**: Full type safety
- **Modern Stack**: Next.js 16, React 19, NextAuth 4

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.7
- **Frontend**: React 19.2.3, TypeScript 5
- **Styling**: TailwindCSS 4.2.1
- **Authentication**: NextAuth 4.24.13
- **Database**: SQLite (development)
- **Deployment**: Ready for Vercel, Netlify, Railway

## 📦 Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
# Google OAuth (get from Google Cloud Console)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Authentication
JWT_SECRET=your-super-secret-jwt-key
NEXTAUTH_SECRET=your-nextauth-secret-key
NEXTAUTH_URL=http://localhost:3000
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 👤 Admin Configuration

Email `yusufdarwis097@gmail.com` is automatically assigned admin role upon login.

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub repository
2. Import repository to [Vercel](https://vercel.com)
3. Configure environment variables in Vercel dashboard
4. Deploy automatically

### Manual Deployment
```bash
# Build project
npm run build

# The .next folder contains the production build
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/             # API routes
│   ├── admin/            # Admin dashboard
│   ├── dashboard/        # User dashboard
│   └── (auth)/          # Auth pages
├── components/          # Reusable components
├── contexts/           # React contexts
├── lib/               # Utilities and configurations
└── styles/             # Global styles
```

## 🔐 Authentication

- **Google OAuth**: One-click authentication
- **Email/Password**: Traditional login
- **Role Assignment**: Automatic based on email
- **Session Management**: JWT tokens with NextAuth

## 📊 Features

### User Features
- Profile management
- Dashboard with analytics
- Role-based access control
- Responsive design

### Admin Features
- User management
- Role assignment
- System analytics
- Full access control

## 📱 Responsive

- Mobile-first design approach
- Touch-friendly interfaces
- Optimized for all screen sizes

## 🎯 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

---

**Built with ❤️ using Next.js and modern web technologies**
