// =========================
// 1. DATA & STATE VARIABLES
// =========================
const questionsDB = [
    {
        question: "Which language is used to structure a webpage?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML",
        explanation: "HTML (HyperText Markup Language) provides the fundamental structure of a webpage."
    },
    {
        question: "Which CSS property controls how elements are aligned along the main axis in Flexbox?",
        options: ["align-items", "flex-direction", "justify-content", "align-content"],
        answer: "justify-content",
        explanation: "justify-content aligns flex items along the main axis of the current line of the flex container."
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Mechanism", "Digital Ordinance Model", "Desktop Oriented Mobile"],
        answer: "Document Object Model",
        explanation: "The DOM is a programming interface for web documents, representing the page so programs can change the document structure, style, and content."
    },
    {
        question: "How do you declare a variable that cannot be reassigned in modern JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: "const",
        explanation: "The 'const' declaration creates a block-scoped reference to a value that cannot be reassigned."
    },
    {
        question: "Which of the following is NOT a semantic HTML element?",
        options: ["<article>", "<footer>", "<div>", "<nav>"],
        answer: "<div>",
        explanation: "<div> is a generic container with no semantic meaning, whereas article, footer, and nav describe their contents."
    },
    {
        question: "In CSS, which selector has the highest specificity?",
        options: ["Class selector", "ID selector", "Inline styles", "Tag selector"],
        answer: "Inline styles",
        explanation: "Inline styles (applied directly to an element via the style attribute) have higher specificity than ID, Class, or Tag selectors."
    },
    {
        question: "What is a JavaScript closure?",
        options: ["A function bundled together with its lexical environment", "A method to close the browser window", "A loop that never ends", "A way to end an array"],
        answer: "A function bundled together with its lexical environment",
        explanation: "A closure gives a function access to its outer scope, even after the outer function has returned."
    },
    {
        question: "How do you store data in the browser that persists even after closing the tab?",
        options: ["sessionStorage", "Cookies", "localStorage", "IndexedDB"],
        answer: "localStorage",
        explanation: "localStorage saves key/value pairs in the browser that do not expire when the browser is closed."
    },
    {
        question: "Which array method creates a new array with the results of calling a provided function on every element?",
        options: ["forEach()", "filter()", "map()", "reduce()"],
        answer: "map()",
        explanation: "The map() method creates a new array populated with the results of calling a provided function on every element in the calling array."
    },
    {
        question: "What does the 'z-index' property do in CSS?",
        options: ["Adjusts the zoom level of an element", "Specifies the stack order of an element", "Changes the font size", "Controls horizontal spacing"],
        answer: "Specifies the stack order of an element",
        explanation: "The z-index property specifies the stack order of an element. Elements with higher z-index values appear in front of those with lower values."
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = []; // Stores { answer: "HTML", timeOut: false }
let score = 0;
let bestScore = 0;
let timeLeft = 30;
let timerInterval;

// =========================
// 2. DOM ELEMENTS
// =========================
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen'),
    review: document.getElementById('review-screen')
};

const dom = {
    bestScoreStart: document.getElementById('best-score-start'),
    currentQNum: document.getElementById('current-q-num'),
    totalQNum: document.getElementById('total-q-num'),
    timer: document.getElementById('timer'),
    timerContainer: document.querySelector('.timer-container'),
    progressBar: document.getElementById('progress-bar'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    liveScore: document.getElementById('live-score'),
    
    // Results
    finalPercentage: document.getElementById('final-percentage'),
    resTotal: document.getElementById('res-total'),
    resCorrect: document.getElementById('res-correct'),
    resIncorrect: document.getElementById('res-incorrect'),
    resBest: document.getElementById('res-best'),
    
    // Buttons
    btnStart: document.getElementById('btn-start'),
    btnReview: document.getElementById('btn-review'),
    btnRestart: document.getElementById('btn-restart'),
    btnRestartReview: document.getElementById('btn-restart-review'),
    
    reviewContainer: document.getElementById('review-container')
};

// =========================
// 3. INITIALIZATION
// =========================
document.addEventListener('DOMContentLoaded', () => {
    loadBestScore();
    setupEventListeners();
});

function setupEventListeners() {
    dom.btnStart.addEventListener('click', startQuiz);
    dom.btnNext.addEventListener('click', nextQuestion);
    dom.btnPrev.addEventListener('click', previousQuestion);
    dom.btnReview.addEventListener('click', reviewAnswers);
    dom.btnRestart.addEventListener('click', restartQuiz);
    dom.btnRestartReview.addEventListener('click', restartQuiz);
}

// =========================
// 4. CORE FUNCTIONS
// =========================
function switchScreen(screenKey) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    screens[screenKey].classList.remove('hidden');
    screens[screenKey].classList.add('active');
}

function shuffleArray(array) {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function startQuiz() {
    shuffledQuestions = shuffleArray(questionsDB);
    currentQuestionIndex = 0;
    userAnswers = new Array(shuffledQuestions.length).fill(null);
    score = 0;
    
    dom.totalQNum.textContent = shuffledQuestions.length;
    switchScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    stopTimer();
    const currentQ = shuffledQuestions[currentQuestionIndex];
    
    dom.currentQNum.textContent = currentQuestionIndex + 1;
    dom.questionText.textContent = currentQ.question;
    updateProgress();
    
    // Handle Navigation Buttons
    dom.btnPrev.disabled = currentQuestionIndex === 0;
    dom.btnNext.disabled = !userAnswers[currentQuestionIndex];
    dom.btnNext.textContent = currentQuestionIndex === shuffledQuestions.length - 1 ? "Finish Quiz" : "Next Question";
    
    // Clear & load options
    dom.optionsContainer.innerHTML = '';
    
    // Shuffle options for rendering, unless already answered to maintain consistency
    let displayOptions = [];
    if (userAnswers[currentQuestionIndex] && userAnswers[currentQuestionIndex].shuffledOptions) {
        displayOptions = userAnswers[currentQuestionIndex].shuffledOptions;
    } else {
        displayOptions = shuffleArray(currentQ.options);
    }

    displayOptions.forEach(option => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = option;
        
        // If question already answered (going back)
        if (userAnswers[currentQuestionIndex]) {
            btn.disabled = true;
            if (option === userAnswers[currentQuestionIndex].answer) {
                btn.classList.add('selected');
            }
            if (option === currentQ.answer) {
                btn.classList.add('correct');
            } else if (option === userAnswers[currentQuestionIndex].answer && option !== currentQ.answer) {
                btn.classList.add('incorrect');
            }
        } else {
            btn.addEventListener('click', () => selectAnswer(option, displayOptions));
        }
        
        dom.optionsContainer.appendChild(btn);
    });

    // Start timer only if question is unanswered
    if (!userAnswers[currentQuestionIndex]) {
        startTimer();
    } else {
        dom.timer.textContent = "--";
        dom.timerContainer.classList.remove('danger');
    }
}

function selectAnswer(selectedOption, shuffledOptionsList) {
    stopTimer();
    const currentQ = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQ.answer;
    
    if (isCorrect) {
        score++;
        dom.liveScore.textContent = score;
    }

    userAnswers[currentQuestionIndex] = {
        answer: selectedOption,
        timeOut: false,
        shuffledOptions: shuffledOptionsList
    };

    // Update UI immediately for selection
    const buttons = dom.optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === currentQ.answer) {
            btn.classList.add('correct');
        } else if (btn.textContent === selectedOption) {
            btn.classList.add('incorrect');
        }
    });

    dom.btnNext.disabled = false;
}

function nextQuestion() {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function updateProgress() {
    const progressPercent = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    dom.progressBar.style.width = `${progressPercent}%`;
}

// =========================
// 5. TIMER LOGIC
// =========================
function startTimer() {
    timeLeft = 30;
    dom.timer.textContent = timeLeft;
    dom.timerContainer.classList.remove('danger');

    timerInterval = setInterval(() => {
        timeLeft--;
        dom.timer.textContent = timeLeft;

        if (timeLeft <= 10) {
            dom.timerContainer.classList.add('danger');
        }

        if (timeLeft <= 0) {
            handleTimeOut();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function handleTimeOut() {
    stopTimer();
    
    // Save as timeout
    const currentQ = shuffledQuestions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = {
        answer: null, // Did not answer
        timeOut: true,
        shuffledOptions: Array.from(dom.optionsContainer.children).map(b => b.textContent)
    };

    // Show correct answer
    const buttons = dom.optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === currentQ.answer) {
            btn.classList.add('correct');
        }
    });

    dom.btnNext.disabled = false;
    
    // Auto move after 2 seconds
    setTimeout(nextQuestion, 2000);
}

// =========================
// 6. SCORING & RESULTS
// =========================
function calculateScore() {
    let correctCount = 0;
    userAnswers.forEach((ans, index) => {
        if (ans && ans.answer === shuffledQuestions[index].answer) {
            correctCount++;
        }
    });
    return correctCount;
}

function showResults() {
    const finalScore = calculateScore();
    const total = shuffledQuestions.length;
    const percentage = Math.round((finalScore / total) * 100);

    dom.resTotal.textContent = total;
    dom.resCorrect.textContent = finalScore;
    dom.resIncorrect.textContent = total - finalScore;
    dom.finalPercentage.textContent = `${percentage}%`;
    
    // Animate Circle Gradient
    dom.finalPercentage.parentElement.style.background = `conic-gradient(var(--primary) ${percentage}%, transparent 0%)`;

    saveBestScore(percentage);
    
    switchScreen('result');
}

function saveBestScore(percentage) {
    if (percentage > bestScore) {
        bestScore = percentage;
        localStorage.setItem('quizBestScore', bestScore);
    }
    dom.resBest.textContent = bestScore;
}

function loadBestScore() {
    const savedScore = localStorage.getItem('quizBestScore');
    if (savedScore) {
        bestScore = parseInt(savedScore, 10);
    }
    dom.bestScoreStart.textContent = bestScore;
}

// =========================
// 7. REVIEW & RESTART
// =========================
function reviewAnswers() {
    dom.reviewContainer.innerHTML = '';
    
    shuffledQuestions.forEach((q, index) => {
        const userAns = userAnswers[index];
        const isCorrect = userAns && userAns.answer === q.answer;
        
        const reviewDiv = document.createElement('div');
        reviewDiv.classList.add('review-item');
        reviewDiv.classList.add(isCorrect ? 'review-correct' : 'review-incorrect');
        
        const userSelectedText = userAns && userAns.answer ? userAns.answer : "Timed Out / No Answer";

        reviewDiv.innerHTML = `
            <h3>Q${index + 1}: ${q.question}</h3>
            <p><strong>Your Answer:</strong> ${userSelectedText}</p>
            <p><strong>Correct Answer:</strong> ${q.answer}</p>
            <div class="review-explanation">${q.explanation}</div>
        `;
        
        dom.reviewContainer.appendChild(reviewDiv);
    });
    
    switchScreen('review');
}

function restartQuiz() {
    dom.liveScore.textContent = "0";
    dom.progressBar.style.width = "0%";
    loadBestScore();
    switchScreen('start');
}