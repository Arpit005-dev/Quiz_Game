# Modern Web Dev Quiz Application

Live Demo: [Add your GitHub Pages / Netlify URL here]

## 📖 Project Description
A sleek, modern, and fully responsive Quiz Application designed to test Web Development fundamentals (HTML, CSS, JavaScript). Built entirely with Vanilla web technologies without utilizing any external frameworks or libraries. 

The application utilizes a glassmorphism UI design, complete with gradient effects, animations, and state persistence using `localStorage`.

## ✨ Features
- **Modern UI/UX:** Glassmorphism design, neon accents, and smooth hover/transition states.
- **Dynamic Quiz Engine:** 10 web dev questions selected and shuffled randomly every time.
- **Randomization:** Both question order and option order are randomized per session.
- **Countdown Timer:** 30 seconds per question with low-time visual warnings and auto-skip.
- **Navigation:** Ability to traverse backwards to view previous answers.
- **Scoring System:** Tracks correct/incorrect answers, calculates percentage, and saves your "Best Score" locally.
- **Review Mode:** Detailed post-quiz review screen showing selected answers, correct answers, and educational explanations.
- **Responsive & Accessible:** Works flawlessly on mobile, tablet, and desktop screens with semantic HTML and keyboard accessibility.

## 🛠️ Technologies Used
- HTML5 (Semantic Structure)
- CSS3 (Flexbox, CSS Variables, Glassmorphism, Media Queries, Animations)
- Vanilla JavaScript (ES6+, DOM Manipulation, LocalStorage, Timer Intervals)

## 📸 Screenshots
*(Add screenshots of your Start Screen, Quiz Screen, and Result Screen here)*

## 📂 Project Structure
```text
quiz-app/
│
├── index.html   # Main HTML structure and semantic markup
├── style.css    # Styling, Layout, and UI aesthetics
├── script.js    # Logic, state management, and DOM manipulation
└── README.md    # Project documentation
```

## 🚀 How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/modern-quiz-app.git
   ```
2. Navigate to the project directory:
   ```bash
   cd modern-quiz-app
   ```
3. Open `index.html` in your favorite web browser. No local server or build tools are required!

## 🧠 JavaScript Functionality Highlights
- **State Management:** Handles scores, timer, current question index, and stored user answers efficiently using isolated state variables.
- **Fisher-Yates Shuffle:** Used to randomly distribute questions and options to ensure no two quiz sessions are exactly the same.
- **Interval Control:** Strict management of `setInterval` and `clearInterval` to handle timer logic seamlessly during forwards/backwards navigation.
- **DOM Architecture:** Functions are modular (`loadQuestion`, `startTimer`, `calculateScore`, `showResults`) preventing monolithic code structures.

## 🔮 Future Improvements
- Implement a backend (Node.js/Express) to fetch questions from a database.
- Add category selection (e.g., specific quizzes for React, Python, UI/UX).
- Include sound effects for correct/incorrect selections.
- Implement user authentication to track scores across multiple devices.
