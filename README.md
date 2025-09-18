# Infivro - Company Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern dark theme design
- 📱 Fully responsive layout
- ⚡ Fast performance with Next.js
- 🎯 SEO optimized
- 💼 Portfolio showcase
- 📞 Contact form
- 🚀 Smooth animations and transitions

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd infivro
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
└── components/
    ├── Header.tsx       # Navigation header
    ├── Hero.tsx         # Hero section
    ├── Intro.tsx        # About section
    ├── Portfolio.tsx    # Portfolio showcase
    ├── Services.tsx     # Services section
    ├── Contact.tsx      # Contact form
    └── Footer.tsx       # Footer
```

## Sections

- **Header**: Navigation with logo and menu
- **Hero**: Main banner with call-to-action
- **Intro**: About section with company info
- **Portfolio**: Project showcase grid
- **Services**: Services offered
- **Contact**: Contact form and information
- **Footer**: Links and company details

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

## Customization

### Colors
The website uses a dark theme with green accents. You can customize colors in the Tailwind configuration or by modifying the component classes.

### Content
Update the content in each component file to match your company's information.

### Images
Replace placeholder images with your actual project screenshots and company assets.

## Deployment

The website can be deployed to any platform that supports Next.js:

- Vercel (recommended)
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## License

This project is licensed under the MIT License.