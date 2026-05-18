const questions = [
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["JavaScript", "C", "SQL", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Transfer Machine Language",
            "Hyperlinks Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result");
const quizBox = document.getElementById("quiz-box");
const scoreElement = document.getElementById("score");

function loadQuestion() {

    resetOptions();

    const q = questions[currentQuestion];

    questionElement.innerText = q.question;

    q.options.forEach(option => {

        const button = document.createElement("button");

        button.innerText = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => selectAnswer(button, q.answer));

        optionsElement.appendChild(button);
    });
}

function resetOptions() {
    nextBtn.style.display = "none";
    optionsElement.innerHTML = "";
}

function selectAnswer(button, correctAnswer) {

    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach(btn => btn.disabled = true);

    if(button.innerText === correctAnswer) {
        button.classList.add("correct");
        score++;
    }
    else {
        button.classList.add("wrong");

        buttons.forEach(btn => {
            if(btn.innerText === correctAnswer) {
                btn.classList.add("correct");
            }
        });
    }

    nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length) {
        loadQuestion();
    }
    else {
        showResult();
    }
});

function showResult() {

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreElement.innerText = `${score} / ${questions.length}`;
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    loadQuestion();
}

loadQuestion();