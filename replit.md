# Amith Kurian Joseph Portfolio Website

## Overview

This is a modern, dynamic portfolio website for Amith Kurian Joseph, a Full Stack Developer. The application is built as a full-stack web application featuring a React frontend with TypeScript, an Express.js backend, and PostgreSQL database integration. The portfolio showcases professional experience, skills, projects, certifications, and includes interactive features like an AI-powered chatbot, project liking/commenting system, and full-content search functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Custom theme provider with light/dark mode toggle
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for projects, likes, comments, messages, chat, and search
- **Data Storage**: In-memory storage with interface for future database integration
- **AI Integration**: Google Gemini AI for chatbot responses and content search

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (Neon serverless)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Data Models**: Users, projects, project likes, project comments, and contact messages

### Component Architecture
- **UI Components**: Modular shadcn/ui components with Radix UI primitives
- **Page Sections**: Componentized sections (Hero, About, Skills, Projects, Experience, Certifications, Contact)
- **Interactive Features**: Chatbot overlay, search overlay, project gallery modal
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

### Authentication & Session Management
- **Session Storage**: PostgreSQL-based sessions with connect-pg-simple
- **User Management**: Basic user system for project interactions (likes/comments)

## External Dependencies

### Core Dependencies
- **@google/genai**: Google Gemini AI API for chatbot and search functionality
- **@neondatabase/serverless**: Neon PostgreSQL serverless database driver
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching

### UI Framework
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Modern icon library

### Development Tools
- **vite**: Frontend build tool and development server
- **typescript**: Type safety across the entire application
- **drizzle-kit**: Database schema management and migrations
- **esbuild**: Fast JavaScript bundler for production builds

### Additional Integrations
- **react-hook-form**: Form state management with validation
- **date-fns**: Date manipulation and formatting
- **wouter**: Lightweight router for single-page application navigation
- **react-icons**: Additional icon sets including technology logos

The application follows a modern full-stack architecture with clear separation of concerns, type safety throughout, and scalable patterns for future enhancements.