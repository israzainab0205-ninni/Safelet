# Safelet - Financial Education Platform

## Project Overview

Safelet is a comprehensive financial education platform designed to teach children and families about money management, savings, and responsible spending. The platform provides interactive tools for parents to manage allowances and for children to learn financial literacy through hands-on experience.

## Features

- **Parent Dashboard**: Manage children's allowances, monitor spending, and track financial progress
- **Child Dashboard**: Interactive interface for children to view balances, set savings goals, and track achievements
- **Financial Education**: Built-in lessons and tools to teach financial literacy
- **Goal Setting**: Help children set and achieve savings goals
- **Transaction Tracking**: Monitor spending patterns and financial habits
- **Dark Mode Support**: Modern UI with light and dark theme options
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **Routing**: React Router v6
- **State Management**: React Query for server state
- **UI Components**: Radix UI primitives with custom styling
- **Build Tool**: Vite
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account for backend services

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd smartpay-junior
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx       # Main layout component
│   ├── AuthPage.tsx     # Authentication pages
│   ├── ParentDashboard.tsx
│   ├── ChildDashboard.tsx
│   └── ui/              # Base UI components
├── pages/               # Page components
│   ├── Index.tsx        # Landing page
│   ├── AboutPage.tsx    # About page
│   └── SavingsPage.tsx  # Savings management
├── hooks/               # Custom React hooks
├── contexts/            # React contexts
├── lib/                 # Utility functions
└── types/               # TypeScript type definitions
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project uses ESLint for code linting and follows React best practices. All components are written in TypeScript with proper type definitions.

## Deployment

The project can be deployed to any static hosting service that supports Node.js applications, such as:

- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

For production deployment:

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository or contact the development team.