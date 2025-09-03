# MarketCal - Marketing Calendar Application

## Overview

MarketCal is a comprehensive marketing calendar application built for planning, organizing, and tracking marketing tasks across multiple platforms and channels. The application provides a visual calendar interface where users can create, view, and manage marketing activities with detailed categorization by task types, platforms, priorities, and completion status.

The system is designed as a full-stack web application with a React frontend and Express backend, featuring a modern component-based architecture with comprehensive task management capabilities for marketing teams.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for the main application framework
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query (React Query)** for server state management, caching, and data synchronization
- **React Hook Form** with Zod validation for form handling and schema validation
- **Shadcn/ui** component library built on Radix UI primitives for consistent, accessible UI components
- **Tailwind CSS** for utility-first styling with CSS custom properties for theming

### Backend Architecture
- **Express.js** server with TypeScript for API endpoints and middleware
- **RESTful API** design with routes for CRUD operations on marketing tasks
- **In-memory storage** implementation with interface pattern for easy database migration
- **Zod schemas** shared between frontend and backend for consistent data validation
- **Error handling middleware** for centralized error processing and logging

### Database Design
- **PostgreSQL** as the target database (configured via Drizzle but currently using memory storage)
- **Drizzle ORM** for type-safe database operations and migrations
- **Neon Database** serverless PostgreSQL integration for cloud deployment
- Marketing tasks table with fields for title, description, task type, platforms, date/time, priority, and completion status

### Component Structure
- **Layout Components**: Sidebar navigation, top navigation bar, and right sidebar for task details
- **Calendar Components**: Month/week/day view calendar with drag-and-drop task management
- **Form Components**: Task creation and editing modal with platform selection and validation
- **UI Components**: Comprehensive design system with buttons, inputs, modals, badges, and data display components

### State Management
- **Server State**: TanStack Query for API data fetching, caching, and optimistic updates
- **Client State**: React hooks and context for UI state like modal visibility and filter settings
- **Form State**: React Hook Form for complex form validation and submission handling

### Data Flow
- API requests flow through TanStack Query for caching and error handling
- Shared TypeScript types and Zod schemas ensure type safety across the stack
- Task operations include create, read, update, delete with real-time UI updates
- Filter and search functionality for task organization by type, platform, and date ranges

### Authentication & Security
- Session-based authentication preparation (connect-pg-simple for session storage)
- CORS and security middleware configured for Express server
- Input validation on both client and server sides using shared Zod schemas

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection for cloud deployment
- **drizzle-orm & drizzle-kit**: Type-safe ORM with migration tools for database management
- **@tanstack/react-query**: Powerful data synchronization and caching library for React

### UI Framework
- **@radix-ui/***: Complete set of accessible, unstyled UI primitives for building the design system
- **tailwindcss**: Utility-first CSS framework for responsive design and theming
- **class-variance-authority & clsx**: Component variant management and conditional className utilities

### Form Handling
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Integration layer for external validation libraries
- **zod**: TypeScript-first schema validation for forms and API data

### Development Tools
- **vite**: Next-generation frontend build tool with fast HMR and optimized builds
- **tsx**: TypeScript execution engine for running the development server
- **esbuild**: Fast JavaScript bundler for production builds

### Date Management
- **date-fns**: Modern JavaScript date utility library for calendar operations and formatting

### Additional Features
- **wouter**: Minimalist routing library as a lightweight alternative to React Router
- **cmdk**: Command palette component for improved user experience
- **embla-carousel-react**: Touch-friendly carousel component for mobile interfaces
- **lucide-react**: Beautiful, customizable icon library for consistent visual design