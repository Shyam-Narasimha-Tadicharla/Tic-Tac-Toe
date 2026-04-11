# Tic-Tac-Toe — Browser Game

A classic two-player Tic-Tac-Toe game built with HTML, CSS, and vanilla JavaScript. Players alternate between X and O on a 3×3 grid, with automatic win detection, draw detection, and a reset option to start a new round.

🔗 **Live Demo**: [Play it here](https://shyam-narasimha-tadicharla.github.io/tic-tac-toe/)

## Preview

![Tic-Tac-Toe Preview](./image.png)

## Features

🎮 **Two-Player Gameplay**
- Alternating turns between Player X and Player O
- Current player indicator updates after every move

🏆 **Win Detection**
- Checks all 8 winning combinations (3 rows, 3 columns, 2 diagonals)
- Highlights the winning combination
- Displays a winner announcement

🤝 **Draw Detection**
- Detects when all cells are filled with no winner
- Shows a draw message

🔄 **Restart**
- Reset button clears the board and starts a fresh game
- Player X always goes first after a reset

## Tech Stack

- **HTML5** — Game board structure
- **CSS3** — Grid layout, cell styling, hover effects, and winner highlight
- **JavaScript (Vanilla)** — Game logic, event handling, win/draw detection

## Getting Started

### Option 1 — Play Live
Visit: [Link](https://shyam-narasimha-tadicharla.github.io/tic-tac-toe/)

### Option 2 — Run Locally

1. Clone the repository
```bash
git clone https://github.com/your-username/tic-tac-toe.git
cd tic-tac-toe
```

2. Open in your browser
```bash
start index.html       # Windows
open index.html        # macOS
xdg-open index.html    # Linux
```

No dependencies, no installations — just open and play.

## Project Structure

```
tic-tac-toe/
├── index.html      # Game board and layout
├── index.css       # Board styling and animations
├── index.js        # Game logic — turns, win detection, reset
├── background_image.jpg  
└── README.md
```

## How It Works

The board is a 3×3 CSS Grid. Each cell listens for a click event. On every click:

1. The current player's mark (X or O) is placed in the cell
2. All 8 winning combinations are checked against the current board state
3. If a match is found → winner is announced
4. If all 9 cells are filled with no winner → draw is declared
5. The Reset button clears state and resets the board

## What I Learned

- Using CSS Grid for symmetric game board layouts
- Managing game state with JavaScript arrays
- Writing a reusable win-condition checker
- Handling DOM events and dynamically updating the UI
- Structuring a complete interactive browser game without frameworks

## Author

**Shyam**
- GitHub: [GitHub](https://github.com/Shyam-Narasimha-Tadicharla)
- LinkedIn: [LinkedIn](https://www.linkedin.com/in/shyam-narasimha-tadicharla-750b6727a/)

---
⭐ If you enjoyed this, give it a star!
