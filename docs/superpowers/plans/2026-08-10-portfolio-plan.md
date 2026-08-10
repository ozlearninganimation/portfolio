# Portfolio Web Application Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a high-end, interactive Motion Graphic & 2D Animation portfolio web app with dark mode, magnetic cursor, Robin Noguier-inspired drag slider, filterable video grid, lightbox modal, and home computer software installation guide Word file.

**Architecture:** Single Page Application (SPA) built with React + Vite + Vanilla CSS design system. Driven by JSON configuration files (`projects.json`, `profile.json`) for zero-code maintenance.

**Tech Stack:** React 18, Vite, Lucide React (Icons), Canvas/CSS animations, docx/markdown generator for user documentation.

## Global Constraints
- High-end dark mode aesthetics with sleek neon glows and smooth transitions.
- 100% free hosting compatible (Vercel/Netlify/GitHub Pages).
- Non-tech friendly: Data easily customizable via JSON files.

---

### Task 1: Scaffold Vite + React Project & Setup Core Design System
**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`
- Create: `src/data/projects.json`, `src/data/profile.json`

- [ ] **Step 1: Create project files and dependencies**
- [ ] **Step 2: Setup CSS Variables in `src/index.css` (Dark mode tokens, typography, glassmorphism utilities)**
- [ ] **Step 3: Create initial sample data in `src/data/projects.json` and `src/data/profile.json`**
- [ ] **Step 4: Verify Vite build and initial rendering**

### Task 2: Build Custom Interactive Cursor & Background Dynamic Shift Component
**Files:**
- Create: `src/components/CustomCursor.jsx`, `src/components/CustomCursor.css`

- [ ] **Step 1: Implement custom smooth magnetic cursor following mouse coordinates**
- [ ] **Step 2: Add hover detection for interactive elements (scaling up, displaying "PLAY" / "VIEW" / "DRAG" labels)**
- [ ] **Step 3: Integrate with App layout**

### Task 3: Build Header Navigation & Hero Section with Showreel Video Modal Trigger
**Files:**
- Create: `src/components/Header.jsx`, `src/components/Hero.jsx`, `src/components/Header.css`, `src/components/Hero.css`

- [ ] **Step 1: Build responsive glassmorphic Header with nav links & "Watch Showreel" CTA button**
- [ ] **Step 2: Build Hero Section with bold typography, tagline, and animated background elements**
- [ ] **Step 3: Connect "Watch Showreel" button to trigger showreel modal**

### Task 4: Build Robin Noguier-Inspired Horizontal Drag Momentum Carousel
**Files:**
- Create: `src/components/HorizontalCarousel.jsx`, `src/components/HorizontalCarousel.css`

- [ ] **Step 1: Implement drag-to-scroll horizontal momentum gallery for featured works**
- [ ] **Step 2: Add mouse drag event listeners, inertia calculation, and item cards with hover previews**

### Task 5: Build Filterable Portfolio Grid & Project Card Components
**Files:**
- Create: `src/components/PortfolioGrid.jsx`, `src/components/ProjectCard.jsx`, `src/components/PortfolioGrid.css`

- [ ] **Step 1: Build filter pill navigation (All, Motion Graphics, 2D Animation, Explainer Videos, Commercials)**
- [ ] **Step 2: Build Project Card component with tool badges, hover video/GIF preview, and click modal handler**

### Task 6: Build Rich Media Project Lightbox Modal
**Files:**
- Create: `src/components/ProjectModal.jsx`, `src/components/ProjectModal.css`

- [ ] **Step 1: Build modal backdrop and container with smooth enter/exit animations**
- [ ] **Step 2: Add responsive video iframe embed (YouTube/Vimeo) and direct HTML5 video player**
- [ ] **Step 3: Display rich metadata (Client, Role, Tools, Storyboard description)**

### Task 7: Build About, Skills, Contact & Social Hub Sections
**Files:**
- Create: `src/components/AboutSection.jsx`, `src/components/ContactSection.jsx`, `src/components/Footer.jsx`, `src/components/Sections.css`

- [ ] **Step 1: Build About Me section with bio, software proficiency badges, and Download CV button**
- [ ] **Step 2: Build Contact Section with email quick-copy toast & social links (Behance, ArtStation, YouTube, Vimeo, LinkedIn)**
- [ ] **Step 3: Build Footer**

### Task 8: Create Word Document Installation & Setup Guide for Home Computer
**Files:**
- Create: `create_word_doc.py` / `Huong_Dan_Cai_Dat_Website_Portfolio.docx` and `Huong_Dan_Cai_Dat_Website_Portfolio.md`

- [ ] **Step 1: Write comprehensive guide in Markdown & generate `.docx` file using Python `python-docx` or Node script**
- [ ] **Step 2: Provide clear step-by-step instructions for Node.js, Git, VS Code, and Antigravity setup at home**

### Task 9: Final Assembly, Verification & Production Build
**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Assemble all components in `src/App.jsx`**
- [ ] **Step 2: Run build command `npm run build` and verify output**
- [ ] **Step 3: Test local dev server and interactive micro-animations**
