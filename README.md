# Pong Game

A classic Pong game built for the web with HTML5 Canvas and vanilla JavaScript. Play directly in your browser with no downloads required!

## How to Play

### Controls
- **Player 1 (Left Paddle):** 
  - `W` to move up
  - `S` to move down

- **Player 2 (Right Paddle):**
  - `↑` (Arrow Up) to move up
  - `↓` (Arrow Down) to move down

### Game Controls
- **SPACE** to start/pause the game
- **R** to reset the game and scores

## Features

- 🎮 **Two-Player Gameplay** - Play against another player on the same keyboard
- 🏓 **Realistic Physics** - Ball speed increases with each paddle hit, with spin based on paddle contact point
- 🎨 **Neon Aesthetic** - Classic retro neon green styling
- 📊 **Live Scoring** - Real-time score display for both players
- ⚡ **Smooth Animation** - 60 FPS game loop using requestAnimationFrame
- 🔧 **Simple & Lightweight** - Pure HTML, CSS, and JavaScript

## Game Rules

- Players use paddles to hit the ball back and forth
- If the ball passes your paddle, your opponent scores a point
- The ball bounces off the top and bottom walls
- Ball speed increases slightly with each paddle hit (up to a maximum speed)
- The ball trajectory changes based on where it hits the paddle (adding spin)

## Technical Details

- Built with HTML5 Canvas API
- No external dependencies required
- Responsive keyboard input handling
- Physics-based collision detection
- Dynamic ball speed and spin mechanics

## Getting Started

Simply open `index.html` in your web browser to start playing!

```bash
# Clone the repository
git clone https://github.com/NishilA18/pong.git

# Navigate to the directory
cd pong

# Open index.html in your browser
# (Double-click index.html or open it with your preferred browser)
```

## Browser Compatibility

Works on all modern browsers that support:
- HTML5 Canvas
- ES6 JavaScript
- CSS3 Gradients

Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

Free to use and modify for personal and educational purposes.

---

Enjoy the game! 🎮
