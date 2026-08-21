# 🧠 Modern Web Dev Quiz Application

<p align="center">
  <strong>A modern, responsive Web Development Quiz built with pure HTML, CSS & JavaScript.</strong>
</p>

<p align="center">
  <a href="YOUR_LIVE_DEMO_URL">🌐 Live Demo</a>
  •
  <a href="YOUR_GITHUB_REPO_URL">📂 Source Code</a>
</p>

---

## 📌 About The Project

**Modern Web Dev Quiz Application** is a sleek and interactive quiz platform designed to test fundamental **HTML, CSS, and JavaScript** knowledge.

The project is built completely with **Vanilla Web Technologies**, with no external frameworks or libraries.

It features a modern **glassmorphism interface**, neon-style accents, smooth animations, randomized questions and options, countdown timers, score tracking, and a detailed answer review system.

---

## ✨ Features

* 🎯 **10 Dynamic Questions** — Questions are randomly shuffled for every session.
* 🔀 **Randomized Options** — Answer choices are shuffled automatically.
* ⏱️ **30-Second Timer** — Each question has an individual countdown.
* ⚠️ **Low-Time Warning** — Visual warning when the timer is running low.
* ⏭️ **Auto Skip** — Automatically moves forward when the timer reaches zero.
* 🔙 **Question Navigation** — Move backward and review previously answered questions.
* 📊 **Score Calculation** — Displays score, percentage, correct and incorrect answers.
* 🏆 **Best Score** — Highest score is stored using `localStorage`.
* 📝 **Review Mode** — Review selected answers, correct answers and explanations.
* 💾 **State Persistence** — Important quiz data is maintained during the session.
* 📱 **Fully Responsive** — Optimized for desktop, tablet and mobile.
* ♿ **Accessible UI** — Semantic HTML and keyboard-friendly interactions.
* ✨ **Modern UI** — Glassmorphism, gradients, animations and neon accents.

---

## 🛠️ Tech Stack

| Technology          | Usage                                            |
| ------------------- | ------------------------------------------------ |
| **HTML5**           | Semantic structure & content                     |
| **CSS3**            | Styling, layouts, animations & responsive design |
| **JavaScript ES6+** | Quiz logic, DOM manipulation & state management  |
| **LocalStorage**    | Best-score persistence                           |
| **Git & GitHub**    | Version control & project hosting                |

---

## 📸 Screenshots

### 🚀 Start Screen

> Add your Start Screen screenshot here.

### 🧠 Quiz Screen

> Add your Quiz Screen screenshot here.

### 🏆 Result Screen

> Add your Result Screen screenshot here.

---

## 📂 Project Structure

```text
quiz-app/
│
├── index.html       # Main HTML structure
├── style.css        # Styling, layout & animations
├── script.js        # Quiz logic & state management
└── README.md        # Project documentation
```

---

## ⚙️ Core JavaScript Features

### 🔄 Randomization

Uses the **Fisher-Yates Shuffle Algorithm** to randomize:

* Quiz questions
* Answer options

This ensures that every quiz session feels different.

### 🧠 State Management

The application maintains important quiz states including:

* Current question
* Selected answers
* Score
* Timer
* Question order
* Quiz progress

### ⏱️ Timer Management

The timer is controlled using:

```javascript
setInterval()
```

and properly cleared using:

```javascript
clearInterval()
```

This prevents multiple timers from running simultaneously during navigation.

### 🌐 DOM Architecture

The JavaScript logic is divided into modular functions such as:

```text
loadQuestion()
startTimer()
calculateScore()
showResults()
```

This keeps the code organized, readable and maintainable.

---

## 🎨 UI & UX

The interface focuses on a modern developer-oriented visual style:

* 🌑 Dark UI
* 🟢 Neon-inspired accents
* 🧊 Glassmorphism cards
* ✨ Smooth transitions
* 📱 Responsive layouts
* 🎯 Clear visual feedback
* ⚡ Interactive hover effects
* 🔔 Timer warnings

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2️⃣ Open the Project

```text
Open index.html in your browser
```

### 3️⃣ Start the Quiz

No installation, dependencies or backend setup is required.

---

## 🔮 Future Improvements

* [ ] 🌐 Backend integration using Java + Spring Boot
* [ ] 🗄️ Database-based question management
* [ ] 📚 Multiple quiz categories
* [ ] ⚛️ React / Python / UI-UX specific quizzes
* [ ] 👤 User authentication
* [ ] ☁️ Cloud-based score tracking
* [ ] 🔊 Correct/incorrect sound effects
* [ ] 📈 Advanced performance analytics
* [ ] 🏅 Global leaderboard
* [ ] 🌍 Multi-language quiz support

---

## 🎯 Learning Outcomes

Through this project, I practiced:

* DOM Manipulation
* JavaScript Event Handling
* Array Methods
* Randomization Algorithms
* Timer & Interval Management
* LocalStorage
* State Management
* Responsive Web Design
* Semantic HTML
* CSS Animations
* Modular JavaScript Architecture

---

## 👨‍💻 Developer

<p align="center">
  <h1>Arpit Mishra</h1><br>
</p>

<p align="center">
  <a href="https://github.com/Arpit005-dev">GitHub</a>
  •
  <a href="https://www.linkedin.com/in/arpit-mishra-839665301">LinkedIn</a>
</p>

---

## ⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.

<p align="center">
  <strong>Built with ❤️ using HTML • CSS • JavaScript</strong>
</p>
