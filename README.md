# 🎯 Guess the Number

A sleek, modern number guessing game built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies, just fun.

---

## What Is It?

**Guess the Number** is a browser-based game where the computer picks a secret number between 1 and 100, and you try to figure it out in as few attempts as possible. After each guess, you get instant feedback — *too high*, *too low*, or *correct!* — guiding you toward the answer.

But it's more than just a guessing game. Enter your name, compete for the fewest attempts, and climb the **persistent leaderboard** that saves your best scores even after you close the browser.

## ✨ Features

- 🎲 **Random Number Generation** — A new secret number every round
- 👤 **Player Identity** — Enter your name before playing for a personalized experience
- 📊 **Live Feedback** — Color-coded messages tell you if your guess is too high, too low, or spot on
- 🔢 **Attempt Tracker** — See how many guesses you've made in real time
- 🏆 **Leaderboard** — Top 10 scores ranked from best to worst, with 🥇🥈🥉 medals
- 💾 **Persistent Scores** — Leaderboard data saved in localStorage — survives page reloads and browser restarts
- 🔄 **Instant Restart** — One-click restart with a smooth rotation animation
- 📱 **Fully Responsive** — Looks great on desktop, tablet, and mobile

## 🎨 Design

The app features a **glassmorphism UI** with:

- A dark, deep-blue background with animated floating gradient blobs
- A frosted-glass game card with blur effects and subtle borders
- Gradient text, smooth hover transitions, and pop-in animations
- The **Outfit** font from Google Fonts for a clean, modern look
- Staggered leaderboard entry animations and a glow effect for new scores

No generic templates. No boring defaults. Just a premium feel from a zero-dependency project.

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic elements) |
| Styling | Vanilla CSS (custom properties, animations, glassmorphism) |
| Logic | Vanilla JavaScript (ES6+, DOM manipulation, localStorage) |
| Font | Google Fonts — Outfit |
| Dependencies | **None** |

## 📁 Project Structure

```
NuberGuessing_app/
├── index.html        # Page structure — welcome screen, game, leaderboard
├── style.css         # All styling — design system, animations, responsive
├── script.js         # Game logic — state, events, leaderboard, storage
├── walkthrough1.md   # Documentation — Part 1: Initial idea & build
├── walkthrough.md    # Documentation — Part 2: Enhancements & features
└── README.md         # This file
```

## 🚀 Getting Started

1. **Clone or download** the project
2. **Open `index.html`** in any modern browser
3. **Enter your name** and start guessing!

That's it. No `npm install`, no build step, no server needed.

## 🕹️ How to Play

1. Type your name on the welcome screen and click **Play**
2. Enter a number between 1 and 100 in the input field
3. Click **Guess** (or press Enter)
4. Read the feedback:
   - 🟡 **Too low** — go higher
   - 🔴 **Too high** — go lower
   - 🟢 **Correct!** — you win! 🎉
5. Your score is saved to the leaderboard automatically
6. Click **Restart Game** to play again and try to beat your best score

## 📖 Documentation

Detailed development walkthroughs are included in the project:

- **`walkthrough1.md`** — The initial concept: prompt breakdown, architecture decisions, and the first build
- **`walkthrough.md`** — Enhancements: CSS fixes, player names, leaderboard system, and localStorage persistence

---

*Built with ❤️ using vanilla web technologies.*
