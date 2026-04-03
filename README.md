# 🍥 Naruto Memory Game
<p align="center">
  <img src="assets/banner.jpg" alt="Naruto Memory Game Banner" width="100%">
</p>

A fully interactive, Naruto-themed memory card game built to push the limits of DOM manipulation, CSS Grids, and complex GSAP animations. 

**[🕹️ Play the Live Demo Here](https://ashishbtech.github.io/naruto-memory-game/)** 

## 🎥 Gameplay Preview

![Naruto Memory Game Preview](/assets/preview.gif)

## 💡 About the Project
This project was built as part of my growing frontend portfolio. While classic memory games are great for learning basic logic, I wanted to take this a step further by implementing a dynamic inventory system. Instead of simply disappearing, matched cards physically fly off the main CSS Grid and land in a "Collected Scrolls" sidebar using complex coordinate mapping. 

## ✨ Key Features
* **Inventory Flight Animation:** Matched cards seamlessly detach from the main grid and animate into a separate collection UI.
* **Custom Shuriken Cursor:** A fully custom, animated SVG cursor that tracks mouse movement and spins faster when hovering over clickable elements.
* **Smart Fallbacks:** Implemented `onerror` handling for dynamic images to ensure the layout never breaks, even if an asset fails to load.
* **Real-time Stats:** Dynamic move counter, live timer, and a rewarding score system.
* **Responsive Design:** Adapts smoothly from desktop to mobile screens.

## 🛠️ Tech Stack
* **HTML5:** Semantic structure.
* **CSS3:** Custom variables, 3D transforms (`preserve-3d`, `backface-visibility`), and CSS Grid.
* **Vanilla JavaScript:** Game logic, DOM manipulation, and dynamic element cloning.
* **GSAP (GreenSock):** Smooth entrance animations, bounce effects, and complex element-to-element flight paths.
