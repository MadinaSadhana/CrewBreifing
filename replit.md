# Overview

This is a **Personalized Pilot Crew Daily Briefing App** - a mobile-first web application designed specifically for airline pilots. The app provides a comprehensive daily briefing experience including flight schedules, weather information, traffic updates, food recommendations, and quick access to essential pilot tools. Built as a full-stack TypeScript application with a modern React frontend and Express backend, it delivers real-time information to help pilots efficiently plan their day from departure to destination.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript in a mobile-first responsive design
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent UI patterns
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for pilot data, flight information, weather, traffic, and recommendations
- **Development**: Hot reload with Vite integration for seamless full-stack development
- **Error Handling**: Centralized error middleware with structured JSON responses

## Data Storage & Schema
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Relational tables for users, flights, weather data, traffic information, and recommendations
- **Development Storage**: In-memory storage implementation for rapid prototyping
- **Migrations**: Drizzle Kit for database schema management and versioning

## Key Design Patterns
- **Monorepo Structure**: Shared TypeScript types between client and server via `/shared` directory
- **Component Architecture**: Reusable UI components with consistent design patterns
- **Mobile-First Design**: Optimized for pilot use on mobile devices with touch-friendly interfaces
- **Tab-Based Navigation**: Intuitive navigation between Dashboard, Weather, Traffic, Dining, and Airport sections
- **Real-Time Updates**: Automatic data refresh and live time display for current flight information

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL for cloud-hosted data storage
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Drizzle Kit**: Database migration and schema management tools

## UI & Styling
- **Radix UI**: Headless component primitives for accessible UI building blocks
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide Icons**: Consistent icon library for navigation and visual elements
- **Google Fonts**: Typography with Inter font family for clean readability

## Development & Build Tools
- **Vite**: Modern build tool with HMR and optimized bundling
- **TypeScript**: Static typing for improved code quality and developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

## Runtime Libraries
- **React Query**: Server state management with intelligent caching and synchronization
- **React Hook Form**: Form state management with validation
- **Date-fns**: Date manipulation and formatting utilities
- **Wouter**: Minimalist client-side routing solution

The application is designed to be easily deployable on Replit with automatic environment setup and can scale to accommodate real-world pilot scheduling and briefing requirements.