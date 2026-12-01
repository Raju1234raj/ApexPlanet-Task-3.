
/* =====================================
   INTERACTIVE QUIZ
===================================== */

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "Python", "SQL"],
        answer: 1
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-style", "background", "color", "text-size"],
        answer: 2
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        answer: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: 0
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getClass()",
            "queryId()",
            "selectElement()"
        ],
        answer: 0
    },
    {
        question: "Which method is used to fetch data from an API?",
        options: ["send()", "fetch()", "receive()", "getData()"],
        answer: 1
    },
    {
        question: "Which CSS layout system is one-dimensional?",
        options: ["Grid", "Flexbox", "Table", "Position"],
        answer: 1
    },
    {
        question: "Which event occurs when a user clicks a button?",
        options: ["onchange", "onload", "onclick", "onhover"],
        answer: 2
    }
];

// Quiz elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const progressFill = document.getElementById("progress-fill");
const feedback = document.getElementById("feedback");

const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;
let answered = false;

// Display question
function showQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    progressFill.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";
    feedback.textContent = "";
    nextButton.disabled = true;

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

// Check answer
function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].answer;
    const optionButtons =
        optionsElement.querySelectorAll(".option-btn");

    optionButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== correctIndex) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        feedback.textContent = "Correct answer! Well done.";
        feedback.style.color = "#4ade80";
    } else {
        feedback.textContent = "Incorrect! Check the green answer.";
        feedback.style.color = "#f87171";
    }

    scoreDisplay.textContent = `Score: ${score}`;
    nextButton.disabled = false;
}

// Move to next question
nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Show final result
function showResult() {
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}!`;

    if (score === 10) {
        resultMessage.textContent = "Excellent! Perfect score!";
    } else if (score >= 7) {
        resultMessage.textContent = "Great job! You have good knowledge.";
    } else if (score >= 4) {
        resultMessage.textContent = "Good effort! Keep practising.";
    } else {
        resultMessage.textContent = "Keep learning and try again!";
    }
}

// Restart quiz
restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    resultContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");

    showQuestion();
});

// Start quiz
showQuestion();


/* =====================================
   RANDOM JOKE API
===================================== */

const jokeElement = document.getElementById("joke");
const jokeButton = document.getElementById("joke-btn");

async function getJoke() {
    jokeButton.disabled = true;
    jokeElement.textContent = "Loading a funny joke...";

    try {
        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Programming?type=single"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch joke.");
        }

        const data = await response.json();

        if (data.error || !data.joke) {
            throw new Error("No joke received.");
        }

        jokeElement.textContent = data.joke;

    } catch (error) {
        jokeElement.textContent =
            "Sorry! Unable to load a joke. Please check your internet connection and try again.";

        console.error("API Error:", error);

    } finally {
        jokeButton.disabled = false;
    }
}

// Fetch joke when button is clicked
jokeButton.addEventListener("click", getJoke);
