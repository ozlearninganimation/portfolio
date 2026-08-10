# Portfolio Web Design Specification for Motion Graphic & 2D Animation Designer

**Date**: 2026-08-10  
**Target Audience**: Non-tech Motion Graphic Designer & 2D Animator  
**Theme**: Sleek Dark Mode with High-End Interactive Micro-Animations (Robin Noguier Inspired)  
**Cost**: 100% Free Hosting & Infrastructure (Vercel / Netlify + GitHub)

---

## 1. Overview & Objectives

The goal is to create a state-of-the-art, interactive portfolio web application for a Motion Graphic Designer & 2D Animator. The platform prioritizes visual excellence, dynamic micro-interactions, silky smooth scrolling, interactive cursor behaviors, and non-tech friendly content management via a simple `projects.json` data file.

---

## 2. Tech Stack & Architecture

- **Core Framework**: React 18 + Vite (Fast SPA rendering, zero-lag page feel).
- **Styling & Design System**: Custom Vanilla CSS with CSS Variables for Dark Mode, Glassmorphism, Dynamic Glows, and Animations.
- **Iconography & Badges**: Lucide Icons & Custom SVG badges for tools (After Effects, Illustrator, Premiere, Spine 2D, Cinema 4D, Blender, Photoshop).
- **Interactive Capabilities**:
  - Custom Magnetic & Expanding Cursor (Changes state to "PLAY" / "VIEW" on hover).
  - Scroll-triggered reveal animations & smooth section scrolling.
  - Dynamic Background Color Shifts on scroll.
  - Horizontal Drag / Momentum Carousel for featured work.
  - Hybrid Video Player: Short GIF/WebP/MP4 Hover Previews + Full Lightbox Video Modal (Vimeo / YouTube embeds or direct MP4 links).
- **Data Architecture**:
  - `src/data/projects.json`: Stores all project titles, tags, video URLs, thumbnail/preview URLs, client names, roles, and tool badges.
  - `src/data/profile.json`: Stores designer bio, avatar, skills list, downloadable CV link, social media links (Behance, ArtStation, Vimeo, YouTube, LinkedIn, Instagram).

---

## 3. UI Sections & Components Layout

1. **Header / Navigation Bar**:
   - Brand Logo / Name badge.
   - Smooth nav links (`#work`, `#about`, `#skills`, `#contact`).
   - Highlighted CTA: "Watch Showreel".

2. **Hero Section**:
   - High-impact headline for Motion Graphic Designer & 2D Animator.
   - Interactive Showreel Trigger Button (opens HD Showreel in modal).
   - Animated ambient background gradient glows.

3. **Featured Work Carousel (Horizontal Momentum Slider)**:
   - Robin Noguier-inspired horizontal drag/swipe gallery for top projects.
   - Dynamic cursor state ("DRAG" / "VIEW").

4. **Filterable Portfolio Showcase**:
   - Filter pills: `All`, `Motion Graphics`, `2D Animation`, `Explainer Videos`, `Commercials`.
   - Responsive Grid Cards with hover preview (GIF/MP4 preview on hover).
   - Badge overlays showing tools used.

5. **Project Lightbox Modal**:
   - Fullscreen / Wide backdrop modal with Vimeo/YouTube video iframe or HTML5 video player.
   - Rich details: Client, Role, Tools used, Description, Storyboard/Concept screenshots.

6. **About Me & Skills Section**:
   - Bio & Creative Philosophy.
   - Software Proficiency grid (After Effects, Illustrator, Spine 2D, Photoshop, Cinema 4D, Blender).
   - Download CV button.

7. **Contact & Social Hub**:
   - Direct Email copy button with instant feedback toast.
   - Social links to Behance, ArtStation, Vimeo, YouTube, LinkedIn.

---

## 4. Non-Tech Data Management Workflow

All portfolio projects are driven by `src/data/projects.json`:
```json
[
  {
    "id": "ueno-motion",
    "title": "Ueno Brand Campaign",
    "category": "Motion Graphics",
    "hoverPreview": "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc...",
    "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "description": "2D Animation and motion design for digital campaign.",
    "client": "Ueno Agency",
    "tools": ["After Effects", "Illustrator", "Photoshop"],
    "featured": true
  }
]
```

To add/edit projects, the user simply edits `projects.json` without modifying React code.

---

## 5. Deployment & Multi-PC Synchronization

- Hosted 100% free on Vercel or Netlify via GitHub Private Repository.
- Automatic CD (Continuous Deployment): Editing `projects.json` on GitHub.com automatically deploys the updated portfolio within 10 seconds.
- Setup Guide provided in Word document for installing Node.js, Git, VS Code, and Antigravity at home.
