# RivenFi Landing Page

A modern, responsive landing page for RivenFi — a platform that connects loyalty programs to credit/debit cards, allowing users to earn rewards automatically without needing multiple apps or scanning barcodes.

## 🚀 Project Overview

This is a Next.js 16 application built with TypeScript, featuring:
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS v4
- **Responsive Design**: Fully responsive across all devices
- **Type Safety**: Full TypeScript support
- **Analytics**: Vercel Analytics integration

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js**: Version 18.x or higher ([Download](https://nodejs.org/))
- **pnpm**: Package manager (will be installed with Node.js or can be installed separately)

### Installing pnpm

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

Or using Homebrew (macOS):

```bash
brew install pnpm
```

## 🛠️ Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd rivenfi-landing-2
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

   This will install all required dependencies including:
   - Next.js 16
   - React 19
   - Tailwind CSS v4
   - shadcn/ui components
   - And all other project dependencies

## 🏃 Running the Application

### Development Mode

Start the development server:

```bash
pnpm dev
```

The application will be available at:
- **Local**: http://localhost:3000
- **Network**: Check the terminal for the network URL

The development server includes:
- Hot Module Replacement (HMR) for instant updates
- Fast Refresh for React components
- Error overlay for debugging

### Production Build

1. **Build the application**:
   ```bash
   pnpm build
   ```

2. **Start the production server**:
   ```bash
   pnpm start
   ```

   The production server will run on http://localhost:3000

### Linting

To check code quality and find potential issues:

```bash
pnpm lint
```

## 📁 Project Structure

```
rivenfi-landing-2/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main landing page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── consumer-section.tsx
│   ├── footer.tsx
│   ├── hero-section.tsx
│   ├── how-it-works-section.tsx
│   ├── merchant-section.tsx
│   ├── navigation.tsx
│   └── theme-provider.tsx
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
│   └── utils.ts
├── public/               # Static assets
│   ├── Consumer_simplicity.png
│   ├── Consumer_pic.png
│   ├── Unifed_merchant_chanel.png
│   ├── Enrol_Card.png
│   ├── Select_loyalty.png
│   └── Pay_how_you_do.png
├── styles/               # Additional styles
├── components.json       # shadcn/ui configuration
├── next.config.mjs       # Next.js configuration
├── package.json          # Project dependencies
├── postcss.config.mjs    # PostCSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎨 Key Features

### Landing Page Sections

1. **Navigation**: Sticky header with smooth scrolling navigation
2. **Hero Section**: Main call-to-action with waitlist form
3. **How It Works**: Explanation of the RivenFi platform
4. **Consumer Section**: Benefits for end users
5. **Merchant Section**: Partnership opportunities for merchants
6. **Footer**: Site links and additional information

### Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Analytics**: Vercel Analytics
- **Forms**: React Hook Form
- **Validation**: Zod

## 🔧 Configuration

### Environment Variables

**For Local Development:**
1. Copy the example file: `cp .env.example .env.local`
2. Open `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```
3. **Important**: `.env.local` is gitignored and should never be committed

**Getting Supabase Credentials:**
1. Sign up at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → API
4. Copy the "Project URL" and "anon public" key

**Database Setup:**
1. Go to SQL Editor in your Supabase dashboard
2. Copy and paste the contents of `supabase-schema.sql`
3. Run the query to create the necessary tables

**For Production Deployment:**
- Set environment variables in your hosting platform (Vercel, Netlify, etc.)
- Do NOT commit `.env.local` - set variables in your platform's dashboard instead

See `SUPABASE_SETUP.md` for detailed setup instructions.

### TypeScript

The project uses strict TypeScript configuration. Type checking is configured but build errors are ignored for faster development (configured in `next.config.mjs`).

### Tailwind CSS

The project uses Tailwind CSS v4 with the new PostCSS plugin. Configuration is minimal and uses CSS variables for theming.

## 📝 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use, Next.js will automatically try the next available port. Alternatively, you can specify a port:

```bash
pnpm dev -- -p 3001
```

### Peer Dependency Warnings

You may see a warning about `vaul` and React 19 peer dependencies. This is a known issue and shouldn't affect functionality. The library should work fine with React 19 despite the warning.

### Build Errors

If you encounter TypeScript errors during build, check:
1. All dependencies are installed: `pnpm install`
2. Type definitions are up to date
3. Node.js version is compatible (18.x or higher)

### Turbopack Build Issues

If you encounter Turbopack errors during build (particularly permission-related errors), try:
1. Running the dev server instead: `pnpm dev` (usually works fine)
2. Disabling Turbopack by running: `pnpm build --no-turbo`
3. Check if there are conflicting lockfiles in parent directories

### Image assets

Place the following images in the `public/` directory with exact filenames:

- `Consumer_simplicity.png` (used in `components/hero-section.tsx`)
- `Consumer_pic.png` (used in `components/consumer-section.tsx`)
- `Unifed_merchant_chanel.png` (used in `components/merchant-section.tsx` and `components/how-it-works-section.tsx`)
- `Enrol_Card.png` (used in `components/how-it-works-section.tsx`)
- `Select_loyalty.png` (used in `components/how-it-works-section.tsx`)
- `Pay_how_you_do.png` (used in `components/how-it-works-section.tsx`)

## 🚀 Deployment

This application is ready for deployment on Vercel:

1. Push your code to a Git repository
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build

The project is already configured with:
- Optimized images (currently unoptimized for development)
- Vercel Analytics integration

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [React 19 Documentation](https://react.dev)

## 📄 License

This project is private and proprietary.

---

**Note**: The waitlist form in the hero section currently has a TODO comment for Supabase integration. This functionality will need to be implemented for production use.

