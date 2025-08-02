# Gahez - Restaurant Ordering System

A modern, responsive restaurant ordering system built with React, TypeScript, and Tailwind CSS.

## 📚 Documentation for Developers

This project includes comprehensive documentation to help junior developers understand and contribute to the codebase:

### 🎯 Main Guides

- **[📖 Developer Guide](./DEVELOPER_GUIDE.md)** - Complete guide for developers with project overview, tech stack, and core concepts
- **[🧩 Component Guide](./COMPONENT_GUIDE.md)** - Detailed documentation of all components with examples and patterns
- **[🌐 API Integration Guide](./API_GUIDE.md)** - How to work with APIs, error handling, and best practices
- **[🚀 Setup &amp; Deployment Guide](./SETUP_DEPLOYMENT_GUIDE.md)** - Environment setup, build process, and deployment instructions
- **[🏗 Architecture Diagrams](./ARCHITECTURE_DIAGRAMS.md)** - Visual representations of system architecture and data flow

### 📁 Quick Links

- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Features](#-features)
- [Tech Stack](#-tech-stack)

## ✨ Features

- 🔐 **Authentication**: Google OAuth integration with JWT tokens
- 🏪 **Restaurant Discovery**: Browse restaurants with real-time status
- 🛒 **Multi-Branch Cart**: Separate carts for different restaurants
- 📱 **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- ⚡ **Fast Loading**: Optimized with Vite and lazy-loaded components
- 🎨 **Modern UI**: Clean design with Tailwind CSS and smooth animations
- 📊 **Order Tracking**: Real-time order status updates
- 🎯 **Type Safe**: Full TypeScript integration for better development experience

## 🛠 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Iconify React for scalable vector icons
- **HTTP Client**: Axios for API communication
- **Routing**: React Router Dom for client-side navigation
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: React Context API for global state

## 📁 Project Structure

```
gahez/
├── public/                 # Static assets
├── src/
│   ├── features/          # Feature-based components
│   │   ├── auth/         # Authentication components
│   │   ├── branch/       # Restaurant/branch components
│   │   ├── cart/         # Shopping cart functionality
│   │   ├── home/         # Home page components
│   │   └── order/        # Order management
│   ├── routes/           # Page-level components
│   ├── utils/            # Utility functions and API client
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── Documentation Files   # Comprehensive developer guides
└── Configuration Files   # TypeScript, Tailwind, Vite configs
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Git

### Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd gahez

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Environment Setup

Create a `.env.development` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

## 🏗 Architecture Overview

The application follows a feature-based architecture with clear separation of concerns:

```mermaid
graph TD
    A[User Interface] --> B[React Components]
    B --> C[Context Providers]
    C --> D[API Client]
    D --> E[Backend Services]
  
    F[Authentication] --> C
    G[Cart Management] --> C
    H[Order Tracking] --> C
```

## 🎨 Design System

The app uses a consistent design system built with Tailwind CSS:

- **Colors**: Custom color palette with CSS variables
- **Typography**: Responsive font sizes and weights
- **Components**: Reusable component patterns
- **Layouts**: Flexible grid and flexbox layouts
- **Animations**: Smooth transitions and hover effects

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large**: 1280px and up

## 🔒 Authentication

- Google OAuth integration
- JWT token-based authentication
- Automatic token refresh
- Protected routes for authenticated users
- Persistent login state

## 🛒 Cart System

- Multi-restaurant cart support
- Persistent cart storage (localStorage)
- Real-time cart updates
- Branch-specific cart management
- Cart overview with branch status

## 📦 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run type-check   # Run TypeScript type checking
```

## 🚀 Deployment

The application can be deployed to any static hosting service:

- **Netlify**: Automatic deployments from Git
- **Vercel**: Zero-config deployments
- **AWS S3**: Static website hosting
- **Docker**: Containerized deployment

See the [Setup &amp; Deployment Guide](./SETUP_DEPLOYMENT_GUIDE.md) for detailed instructions.

## 🤝 Contributing

1. Read the [Developer Guide](./DEVELOPER_GUIDE.md) to understand the codebase
2. Check the [Component Guide](./COMPONENT_GUIDE.md) for component patterns
3. Follow the [API Guide](./API_GUIDE.md) for API integration
4. Create a feature branch for your changes
5. Test your changes thoroughly
6. Submit a pull request

## 📖 Learning Resources

For junior developers new to the stack:

- **React**: [Official React Documentation](https://react.dev/)
- **TypeScript**: [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- **Tailwind CSS**: [Tailwind Documentation](https://tailwindcss.com/docs)
- **Vite**: [Vite Guide](https://vitejs.dev/guide/)

## 🐛 Troubleshooting

Common issues and solutions are documented in the:

- [Setup &amp; Deployment Guide](./SETUP_DEPLOYMENT_GUIDE.md#-troubleshooting)
- [Developer Guide](./DEVELOPER_GUIDE.md#-troubleshooting)

## 📄 License

This project is licensed under the MIT License.

---

## 💡 For Junior Developers

This project is designed to be educational and includes extensive documentation to help you learn modern React development. Each documentation file includes:

- **Practical examples** with real code snippets
- **Visual diagrams** to understand complex concepts
- **Best practices** and common patterns
- **Troubleshooting guides** for common issues
- **Step-by-step instructions** for setup and deployment

Start with the [Developer Guide](./DEVELOPER_GUIDE.md) and work through the other documentation files to build a comprehensive understanding of the system.

**Remember**: Every expert was once a beginner. Don't hesitate to ask questions and experiment with the code! 🚀

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
