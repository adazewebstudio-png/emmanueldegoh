# Emmanuel Degoh - Real Estate Broker Website

This is a premium, modern, and stylish website for **Emmanuel Degoh**, a professional Real Estate Broker in Ho, Volta Region, Ghana.

## Tech Stack
- **Framework**: Next.js 16 (Latest)
- **CMS**: Sanity.io (for Blog and Property Listings)
- **Styling**: Vanilla CSS Modules
- **Icons**: Lucide React
- **Deployment**: Optimized for Vercel

## Key Features
- **Modern Hero Section**: Highlighting 9+ years of experience and 900+ clients.
- **Dynamic Listings**: Schema-ready for property listings.
- **Professional Blog**: Integrated with Sanity for easy content management.
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop.
- **Contact Integration**: Direct call and message features.

## Setup Instructions

### 1. Environment Variables
Create a `.env.local` file in the root directory and add your Sanity credentials:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally
```bash
npm run dev
```

### 4. Deploy to Vercel
Push this repository to GitHub and connect it to Vercel. Make sure to add the Environment Variables in the Vercel dashboard.

## Folder Structure
- `src/app`: Page routes (Home, About, Blog, Contact, Listings)
- `src/components`: Reusable UI components (Navbar, Footer)
- `src/sanity`: Sanity schemas and configurations
- `public/images`: Static assets and Emmanuel's profile photo

---
Built with pride for Emmanuel Degoh.
