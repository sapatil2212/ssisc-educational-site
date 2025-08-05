# 🎓 Sai Institute - Educational Website

A modern, responsive website for Sai Institute, an educational institution offering comprehensive coaching for competitive exams including JEE, NEET, and foundation courses.

![Sai Institute Website](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-6.2.0-purple?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🎯 Core Functionality
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Course Management**: Detailed information about various educational programs
- **Student Results**: Showcase of successful student achievements
- **Contact & Enrollment**: Integrated contact forms and enrollment system
- **Payment Integration**: Razorpay payment gateway for course enrollment

### 📚 Educational Programs
- **JEE Preparation**: Comprehensive engineering entrance exam coaching
- **NEET Preparation**: Medical entrance exam preparation
- **Foundation Courses**: Early preparation for competitive exams
- **Integrated Batches**: Combined preparation programs

### 🎨 Design Features
- **Hero Section**: Dynamic image carousel with call-to-action buttons
- **Testimonials**: Student success stories and feedback
- **Gallery**: Photo gallery showcasing institute activities
- **Results Showcase**: Student achievements and success stories
- **Floating Widget**: Quick access to contact and WhatsApp

## 🛠 Tech Stack

### Frontend
- **React 18.3.1** - Modern React with hooks and functional components
- **Vite 6.2.0** - Fast build tool and development server
- **React Router DOM 7.2.0** - Client-side routing
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Framer Motion 11.18.2** - Animation library
- **AOS (Animate On Scroll) 2.3.4** - Scroll animations

### UI Components
- **Radix UI** - Accessible component primitives
- **Shadcn/ui** - Modern component library
- **Lucide React** - Beautiful icons
- **React Icons** - Icon library
- **Material Tailwind** - Material Design components

### Forms & Validation
- **React Hook Form 7.54.2** - Performant forms
- **Formik 2.4.6** - Form management
- **Yup 1.6.1** - Schema validation

### Payment & Integration
- **Razorpay 2.9.6** - Payment gateway integration
- **EmailJS 3.2.0** - Email service integration

### Development Tools
- **ESLint 9.13.0** - Code linting
- **PostCSS 8.5.3** - CSS processing
- **Autoprefixer 10.4.20** - CSS vendor prefixing

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sai-institute-website.git
   cd sai-institute-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 📁 Project Structure

```
sai-institute-website/
├── public/                 # Static assets
│   └── vite.svg
├── src/
│   ├── assets/            # Images, fonts, and static files
│   │   ├── courses/       # Course-related images
│   │   ├── results/       # Student result images
│   │   ├── gallery/       # Gallery images
│   │   └── ...
│   ├── components/        # React components
│   │   ├── HomeComp/      # Home page components
│   │   ├── CoursesComp/   # Course-related components
│   │   ├── ResultComp/    # Results showcase components
│   │   ├── AboutUsComp/   # About us components
│   │   ├── pages/         # Page components
│   │   └── ui/            # Reusable UI components
│   ├── utils/             # Utility functions
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md            # Project documentation
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build the project for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check code quality |

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### Deploy to GitHub Pages
1. Add to `package.json`:
   ```json
   {
     "homepage": "https://yourusername.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Deploy: `npm run deploy`

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style and conventions
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation if needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Website**: [Sai Institute](https://saiinstitute.com)
- **Email**: contact@saiinstitute.com
- **Phone**: +91-XXXXXXXXXX

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the fast build tool
- Tailwind CSS team for the utility-first CSS framework
- All contributors and supporters

---

<div align="center">
  <p>Made with ❤️ for Sai Institute</p>
  <p>Empowering students to achieve their dreams</p>
</div>
