
const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language makes web pages interactive?",
        options: ["JavaScript", "HTML", "CSS", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<p>"],
        answer: "<a>"
    },
    {
        question: "Which method displays a message in the browser console?",
        options: [
            "console.log()",
            "print()",
            "document.write()",
            "alert.log()"
        ],
        answer: "console.log()"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");
const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

// Display question
function loadQuestion() {
    clearInterval(timer);

    timeLeft = 15;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    nextButton.disabled = true;

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });

    updateTimer();
    startTimer();
}

// Timer function
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timer);
            disableOptions();

            nextButton.disabled = false;
            nextButton.textContent =
                currentQuestion === questions.length - 1
                    ? "See Result"
                    : "Next Question";

            // Automatically move to the next question
            setTimeout(() => {
                if (!nextButton.disabled) {
                    nextQuestion();
                }
            }, 1000);
        }
    }, 1000);
}

// Update timer display
function updateTimer() {
    timerElement.textContent = `Time: ${timeLeft}s`;
}

// Select answer
function selectAnswer(button, selectedOption) {
    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].answer;

    disableOptions();

    if (selectedOption === correctAnswer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");

        // Show correct answer
        Array.from(optionsElement.children).forEach(option => {
            if (option.textContent === correctAnswer) {
                option.classList.add("correct");
            }
        });
    }

    nextButton.disabled = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See Result"
            : "Next Question";
}

// Disable all options
function disableOptions() {
    Array.from(optionsElement.children).forEach(button => {
        button.disabled = true;
    });
}

// Move to next question
function nextQuestion() {
    clearInterval(timer);

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Display final result
function showResult() {
    clearInterval(timer);

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    document.getElementById("score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    let percentage = (score / questions.length) * 100;

    let message = "";

    if (percentage === 100) {
        message = "Excellent! Perfect Score!";
    } else if (percentage >= 60) {
        message = "Great Job! Keep Learning!";
    } else {
        message = "Good Try! Practice More!";
    }

    document.getElementById("message").textContent = message;
}

// Restart quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    loadQuestion();
}

// Next button event
nextButton.addEventListener("click", nextQuestion);

// Start quiz
loadQuestion();
