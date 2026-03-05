# Pathly – AI Future Lab for Students

Pathly is a premium, AI-powered EdTech platform designed for students from Class 6–12. It combines modern glassmorphism design with advanced interactive modules for career exploration and skill development.

## 🚀 Key Features

### 1. Career Simulation Module
- **Interactive Scenarios**: Step into roles like Doctor, Software Developer, IAS Officer, Engineer, Entrepreneur, and Scientist.
- **Decision Trees**: Every choice impacts your score in Problem Solving, Decision Making, Empathy, and Logic.
- **AI Feedback**: Real-time evaluation of your decisions with detailed performance reports.

### 2. AI Tutor Module
- **Context-Aware Learning**: AI understands your class level (6-12) and simplifies complex topics.
- **Interactive Tools**: Buttons for "Explain Simply", "Give Examples", and "Quiz Me".
- **Dynamic Quiz Generation**: Test your knowledge on any subject instantly.

### 3. Skill Assessment Module
- **Comprehensive Testing**: 5 core categories including Logical Reasoning, Creativity, Leadership, Communication, and Analytical Thinking.
- **Career Matching Engine**: Advanced algorithm that suggests the best career paths based on your test results.

### 4. Future Skills Lab
- **Structured Modules**: AI Basics, Entrepreneurship, Financial Literacy, Coding, and more.
- **Interactive Challenges**: Lessons followed by mini-challenges to award XP and badges.

### 5. Student Dashboard & Profile
- **Gamification**: XP points, levels, and achievement badges to keep students motivated.
- **Progress Tracking**: Visual indicators for all learning activities.
- **PDF Career Reports**: Downloadable professional reports summarising simulations and skills.

## 🛠️ Tech Stack
- **Frontend**: Next.js 14 (App Router), React, Framer Motion
- **Styling**: Vanilla CSS (Custom Glassmorphism System)
- **Backend/Auth**: Supabase (PostgreSQL)
- **AI**: Integration ready for OpenAI or any GPT-compatible API

## 📦 Setup Instructions

1. **Environment Setup**:
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Supabase tokens (URL and Anon Key)

2. **Database Setup**:
   - Go to your Supabase Dashboard
   - Open the SQL Editor
   - Copy and run the contents of the `supabase_schema.sql` (Check artifacts directory)

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📂 Folder Structure
- `src/app`: Next.js pages and layouts (auth, dashboard, modules)
- `src/components`: Shared UI components (Navbar, Sidebar, etc.)
- `src/data`: Static datasets for simulations, skills, and labs
- `src/context`: Auth state management
- `src/lib`: Database client configurations
- `src/app/globals.css`: Core design system
