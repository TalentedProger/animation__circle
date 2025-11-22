# Animated Preloader with Starry Background

## Overview

This is a frontend-only web application that implements an animated preloader with a starry night sky background and glassmorphism effects. The preloader displays for a minimum of 5 seconds before revealing the main content, ensuring users see the loading animation even on fast connections. The project uses vanilla HTML, CSS, and JavaScript without any frameworks or build tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (November 22, 2025)

- **Code Organization**: Split single HTML file into three separate files (index.html, styles.css, script.js) for better maintainability
- **Animated Starry Background**: Replaced video background with pure CSS animated star field using three parallax layers with different speeds (50s, 100s, 150s) and sizes
- **Glassmorphism Effects**: Updated preloader elements to use semi-transparent glass effect with `backdrop-filter: blur(10px)` and `rgba(255, 255, 255, 0.1)` background
- **Neon Glow Shadows**: Added pulsating neon box-shadows for each element in their original colors:
  - Green (rgba 25, 166, 140) for checkmark element
  - Red (rgba 246, 61, 58) for settings gear element
  - Yellow (rgba 253, 165, 67) for lightning bolt element
  - Blue (rgba 25, 59, 72) for digital grid element
- **Scale Animation**: Added smooth scale-up effect (1.3x) to active element during movement transitions in the spin keyframes

## System Architecture

### Frontend Architecture

**Static HTML Structure**
- Single-page application with no framework dependencies
- Uses semantic HTML5 with a preloader overlay and main content section
- Three-layer starry background implemented using multiple div elements with CSS box-shadow animations
- Clean separation of concerns: HTML (structure), CSS (presentation), JavaScript (behavior)

**Vanilla JavaScript Implementation**
- Pure JavaScript (no frameworks or libraries)
- Event-driven architecture using browser APIs (`window.addEventListener`)
- State management through boolean flags (`pageLoaded`, `minTimePassed`)
- Dual-condition loading logic: content is revealed only when both the page has fully loaded AND a minimum 5-second timer has elapsed

**CSS Animation System**
- Radial gradient background for deep space night sky effect (#1b2735 to #090a0f)
- Multi-layered star field animation using box-shadow technique for performance (three layers with different star sizes and movement speeds)
- Glassmorphism styling with backdrop-filter blur and semi-transparent backgrounds
- Individual neon glow animations (glowGreen, glowRed, glowYellow, glowBlue) with pulsating box-shadows
- Custom keyframe animations for the rotating preloader elements with scale transformations
- Smooth opacity transitions for preloader hide/show
- Fixed positioning strategy for overlay elements

**Loading Strategy**
The application implements a sophisticated loading pattern:
1. Minimum display time of 5 seconds ensures visibility on fast connections
2. Page load detection using window.load event
3. Graceful degradation with smooth fade transitions
4. DOM cleanup after animation completion to prevent memory leaks

**Design Patterns**
- Observer pattern: event listeners monitor page load state
- State machine: two boolean flags control preloader visibility
- Separation of concerns: HTML structure, CSS presentation, and JavaScript behavior are cleanly separated
- Progressive enhancement: core content is accessible even if JavaScript fails

## External Dependencies

**None** - This is a zero-dependency project that relies solely on:
- Native browser APIs (DOM, Window events)
- CSS3 animations and transitions
- HTML5 semantic elements

The project is completely self-contained and can run in any modern web browser without requiring external libraries, frameworks, package managers, or build tools.