# Project Setup Guide

A collaborative project management platform with real-time document editing, Kanban boards, and version control.

## Architecture Overview

This is a monorepo containing:
- **Frontend**: React + TypeScript + Vite with TipTap editor
- **Backend**: Node.js + Express + Socket.io + Prisma
- **Workers**: Background job processor for email notifications snd autosave functionality
- **Database**: PostgreSQL
- **Cache/Queue**: Redis

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v22.x (specified in frontend/package.json)
- **PostgreSQL**: v14 or higher
- **Redis**: v6 or higher
- **npm** or **yarn**: Latest version

## Quick Start

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install worker dependencies
cd ../workers/updatedocs
npm install
```



### 3. Redis Setup

#### Start Redis

```bash


# Or using Docker
docker run --name redis -p 6379:6379 -d redis
```

### 4. Environment Configuration

#### Backend Configuration

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mydb?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this"
PORT=5000
WS_PORT=8080
REDIS_URL="redis://localhost:6379"
CORS_ORIGIN="http://localhost:5173"
COOKIE_HTTP_ONLY=true
COOKIE_SECURE=false
COOKIE_SAME_SITE=strict
COOKIE_MAX_AGE=86400000
```
setup the envdata
#### Frontend Configuration

```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:8080
VITE_SOCKET_URL=http://localhost:5000
VITE_NODE_ENV=development
```

#### Worker Configuration

```bash
cd ../workers/updatedocs
cp .env.example .env
```

Edit `workers/updatedocs/.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mydb?schema=public"
REDIS_URL="redis://localhost:6379"
MY_EMAIL="your-email@gmail.com"
GMAIL_PASSWORD="your-gmail-app-password"
```

**Note**: For Gmail, generate an App Password at https://myaccount.google.com/apppasswords

### 5. Database Migration

```bash
cd backend

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev

cd ../workers/updatedocs
npx prisma generate client
# (Optional) Seed database if you have seed data
# npx prisma db seed
```

### 6. Start Development Servers

You'll need **4 terminal windows**:

#### Terminal 1: Backend Server
```bash
cd backend
npm run dev
```
Server runs on: http://localhost:5000

#### Terminal 2: WebSocket Server
The backend also starts the WebSocket server on port 8080 for real-time collaboration.

#### Terminal 3: Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:5173

#### Terminal 4: Worker (Background Jobs)
```bash
cd workers/updatedocs
npm run dev
```

## Features

### Core Functionality

- **User Authentication**: JWT-based auth with secure cookies
- **Project Management**: Create and manage projects with role-based access
- **Real-time Collaboration**: Multiple users can edit documents simultaneously using Yjs
- **Document Versioning**: Track changes and restore previous versions
- **Kanban Boards**: Visual task management with drag-and-drop
- **Activity Logs**: Track all project activities
- **Email Notifications**: Background job processing for notifications

### Tech Stack

**Frontend:**
- React 19 with TypeScript
- TipTap (rich text editor with Yjs collaboration)
- Tailwind CSS + Radix UI
- Socket.io client for real-time updates
- Zustand for state management
- React Router for navigation

**Backend:**
- Express.js
- Prisma ORM
- Socket.io for WebSocket connections
- y-websocket for Yjs collaboration
- BullMQ for job queues
- bcrypt for password hashing
- JWT for authentication

**Worker:**
- BullMQ consumer
- Nodemailer for email sending
- Prisma for database access

## Database Schema

Key models:
- **User**: Authentication and user profiles
- **Project**: Project containers with ownership
- **ProjectMember**: Role-based project access (OWNER, ADMIN, EDITOR, VIEWER)
- **Page**: Document pages within projects
- **pageVersion**: Version control for documents
- **updates**: Incremental updates to page versions
- **Kanbanboard**: Kanban board per project
- **Card**: Tasks with assignees, priorities, and labels
- **Log**: Activity tracking




## Project Structure

```
.
├── backend/                 # Express backend server
│   ├── prisma/             # Database schema and migrations
│   ├── src/                # Source code
│   └── dist/               # Compiled JavaScript
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── api/            # API client
│   │   └── utils/          # Utility functions
│   └── public/             # Static assets
├── workers/
│   └── updatedocs/         # Background job worker
│       ├── src/
│       └── prisma/         # Shared Prisma schema
└── docs/                   # Documentation

```

## API Endpoints

The backend exposes REST APIs and WebSocket connections:

- **REST API**: http://localhost:5000/api/*
- **WebSocket**: ws://localhost:8080
- **Socket.io**: http://localhost:5000 (Socket.io connection)

