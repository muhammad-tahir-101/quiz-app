// Quiz Questions (JSON Array)
const questions = [
    {
       question: "What does DOM stand for in JavaScript?",
        options: ["Document Object Model", "Data Object Method", "Dynamic Object Module", "Digital Object Manager"],
        answer: "Document Object Model"
    },
    {
        question: "Which method selects the first element matching a CSS selector?",
        options: ["getElementById()", "querySelectorAll()", "querySelector()", "selectElement()"],
        answer: "querySelector()"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Transfer Machine Language",
            "Hyperlink and Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
       question: "How do you create a new HTML element in JavaScript?",
        options: ["newElement()", "createElement()", "addElement()", "makeElement()"],
        answer: "createElement()"
    },
    {
        question: "Which method adds a node as the last child of a parent node?",
        options: ["insertChild()", "appendChild()", "addChild()", "appendNode()"],
        answer: "appendChild()"
    },
    {
        question: "What is the correct way to hide an element using CSS classes?",
        options: [".hideElement()", ".addClass('hidden')", ".classList.add('hidden')", ".toggleClass('hidden')"],
        answer: ".classList.add('hidden')"
    },
    {
       question: "What does JSON stand for?",
        options: ["JavaScript Object Notation", "Just Simple Object Notation", "Java Standard Object Notation", "JSON Object Network"],
        answer: "JavaScript Object Notation"
    },
    {
        question: "Which event listener is triggered when a button is clicked?",
        options: ["onHover", "onClick", "click", "mouseClick"],
        answer: "click"
    },
    {
        question: "How do you prevent default form submission?",
        options: ["event.stop()", "event.preventDefault()", "form.stopSubmit()", "preventDefault()"],
        answer: "event.preventDefault()"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const progressBar = document.getElementById('progress-bar');
const currentQuestionEl = document.getElementById('current-question');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const feedbackMessage = document.getElementById('feedback-message');

// Start Quiz
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
});

// Load Question
function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    
    // Update progress
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    questionText.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    nextBtn.classList.add('hidden');
    selectedAnswer = null;

    // Create options
    currentQuestion.options.forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        optionDiv.textContent = option;
        
        optionDiv.addEventListener('click', () => selectAnswer(optionDiv, option));
        
        optionsContainer.appendChild(optionDiv);
    });
}

// Select Answer
function selectAnswer(optionElement, selectedOption) {
    if (selectedAnswer) return; // Prevent multiple clicks
    
    selectedAnswer = selectedOption;
    const correctAnswer = questions[currentQuestionIndex].answer;
    
    // Disable all options
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(opt => {
        opt.style.pointerEvents = 'none';
        
        if (opt.textContent === correctAnswer) {
            opt.classList.add('correct');
        }
        if (opt.textContent === selectedOption && selectedOption !== correctAnswer) {
            opt.classList.add('wrong');
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
    }

    nextBtn.classList.remove('hidden');
}

// Next Question
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// Show Result
function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    scoreEl.textContent = score;
    totalEl.textContent = questions.length;
    
    const percentage = Math.round((score / questions.length) * 100);
    
    if (percentage >= 80) {
        feedbackMessage.textContent = "Excellent! You're a genius!";
        feedbackMessage.style.color = "#22c55e";
    } else if (percentage >= 60) {
        feedbackMessage.textContent = "Good Job! Keep it up";
        feedbackMessage.style.color = "#eab308";
    } else {
        feedbackMessage.textContent = "Better luck next time! You can improve";
        feedbackMessage.style.color = "#f87171";
    }
}

// Restart Quiz
restartBtn.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    startScreen.classList.remove('hidden');
});

console.log("Interactive Quiz App Loaded Successfully!");