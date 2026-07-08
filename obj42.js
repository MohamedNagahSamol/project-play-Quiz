let con_quiz = document.querySelector(".quiz-area");
let con_answer = document.querySelector(".answers-area");
let submit = document.querySelector(".submit-btn");
let progressBar = document.getElementById("progressBar");
let progressText = document.getElementById("progressText");
let scoreDisplay = document.getElementById("scoreDisplay");
let categoryLabel = document.getElementById("categoryLabel");
let minutes = document.querySelector(".minutes");
let seconds = document.querySelector(".seconds");
let quizminte = document.querySelector(".quizminute");
let quizseconds = document.querySelector(".quizsecond");
let bullets = document.getElementById("bullets");
let resultOverlay = document.getElementById("resultOverlay");
let resultIcon = document.getElementById("resultIcon");
let resultTitle = document.getElementById("resultTitle");
let resultScore = document.getElementById("resultScore");
let correctCount = document.getElementById("correctCount");
let wrongCount = document.getElementById("wrongCount");
let accuracyDisplay = document.getElementById("accuracyDisplay");
let playAgainBtn = document.getElementById("playAgainBtn");
let backBtn = document.getElementById("backBtn");
let categoryScreen = document.getElementById("categoryScreen");
let quizScreen = document.getElementById("quizScreen");
let categoryGrid = document.getElementById("categoryGrid");
let readyScreen = document.getElementById("readyScreen");
let readyIcon = document.getElementById("readyIcon");
let readyTitle = document.getElementById("readyTitle");
let readyDesc = document.getElementById("readyDesc");
let startBtn = document.getElementById("startBtn");
let readyBackBtn = document.getElementById("readyBackBtn");

let current_index = 0;
let right_answers = 0;
let quiz_object = [];
let shuffled_questions = [];
let countdowninterval;
let countdowninterva;
let usedIndices = new Set();
let QUESTIONS_PER_ROUND = 10;
let perQTime = 20;
let currentCategory = "";

let categories = [
    { id: "q_programming.json", name: "Programming", icon: "💻", count: 105 },
    { id: "q_math.json", name: "رياضيات", icon: "🔢", count: 100 },
    { id: "q_science.json", name: "علوم", icon: "🔬", count: 102 },
    { id: "q_history.json", name: "تاريخ", icon: "📜", count: 100 },
    { id: "q_english.json", name: "English", icon: "📝", count: 100 },
    { id: "q_general.json", name: "ثقافة عامة", icon: "🌍", count: 107 },
    { id: "q_deen.json", name: "دين", icon: "🕌", count: 100 },
    { id: "q_sports.json", name: "رياضة", icon: "⚽", count: 100 }
];

function shuffle(arr) {
    let a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function shuffleAnswers(question) {
    let answers = [];
    for (let i = 1; i <= 4; i++) {
        answers.push(question["answer_" + i]);
    }
    let correct = question.correct_answer;
    let shuffled = shuffle(answers);
    return { shuffled, correct };
}

function advanceToNext() {
    current_index++;
    con_quiz.innerHTML = "";
    con_answer.innerHTML = "";
    updateScore();
    updateProgress();

    if (current_index === QUESTIONS_PER_ROUND) {
        clearInterval(countdowninterval);
        showResult();
    } else {
        countdownquiz(perQTime, QUESTIONS_PER_ROUND);
        add_date(shuffled_questions[current_index], QUESTIONS_PER_ROUND);
    }
}

function pickQuestions() {
    if (usedIndices.size >= quiz_object.length) {
        usedIndices.clear();
    }
    let available = [];
    for (let i = 0; i < quiz_object.length; i++) {
        if (!usedIndices.has(i)) {
            available.push(i);
        }
    }
    let picked = shuffle(available).slice(0, QUESTIONS_PER_ROUND);
    picked.forEach(i => usedIndices.add(i));
    return picked.map(i => quiz_object[i]);
}

function startQuiz() {
    let roundQuestions = pickQuestions();
    shuffled_questions = shuffle(roundQuestions);
    current_index = 0;
    right_answers = 0;

    let totalsecands = QUESTIONS_PER_ROUND * perQTime;
    creatbullets(QUESTIONS_PER_ROUND);
    updateScore();
    updateProgress();
    add_date(shuffled_questions[current_index], QUESTIONS_PER_ROUND);
    countdown(totalsecands, QUESTIONS_PER_ROUND);
    countdownquiz(perQTime, QUESTIONS_PER_ROUND);

    submit.onclick = () => {
        let answers = document.getElementsByName("questions");
        let theChooseAnswer;
        for (let i = 0; i < answers.length; i++) {
            if (answers[i].checked) {
                theChooseAnswer = answers[i].dataset.answer;
            }
        }

        if (!theChooseAnswer) {
            alert("Please select an answer!");
            return;
        }

        let right_answer = shuffled_questions[current_index].correct_answer;

        if (theChooseAnswer === right_answer) {
            right_answers++;
            handelbullets(1);
        } else {
            handelbullets(2);
        }

        clearInterval(countdowninterva);
        advanceToNext();
    };

    categoryLabel.innerText = currentCategory;
    categoryScreen.style.display = "none";
    readyScreen.style.display = "none";
    quizScreen.style.display = "block";
}

function updateScore() {
    scoreDisplay.innerText = right_answers + " / " + current_index;
}

function updateProgress() {
    let total = shuffled_questions.length;
    let pct = total > 0 ? (current_index / total) * 100 : 0;
    progressBar.style.width = pct + "%";
    progressText.innerText = current_index + " / " + total;
}

let creatbullets = (num) => {
    let temp = "";
    for (let i = 0; i < num; i++) {
        temp += "<span></span>";
    }
    bullets.innerHTML = temp;
};

let add_date = (obj, count) => {
    let quiz_title = document.createElement("h2");
    let quiz_txt = document.createTextNode(obj.title);
    quiz_title.appendChild(quiz_txt);
    con_quiz.appendChild(quiz_title);

    let { shuffled, correct } = shuffleAnswers(obj);

    for (let i = 0; i < 4; i++) {
        let div_anwser = document.createElement("div");
        div_anwser.className = "answer";

        let input = document.createElement("input");
        input.type = "radio";
        input.name = "questions";
        input.id = "answer_" + i;
        input.dataset.answer = shuffled[i];
        let label = document.createElement("label");
        label.htmlFor = "answer_" + i;
        label.innerText = shuffled[i];

        con_answer.appendChild(div_anwser);
        div_anwser.appendChild(input);
        div_anwser.appendChild(label);
    }
};

let handelbullets = (where) => {
    let bulletspan = document.querySelectorAll(".bullets span");
    let arr_span = Array.from(bulletspan);
    let idx = current_index;
    if (idx < arr_span.length) {
        if (where === 1) {
            arr_span[idx].className = "on";
        } else {
            arr_span[idx].className = "in";
        }
    }
};

let countdownquiz = (duration, count) => {
    if (current_index >= count) return;
    clearInterval(countdowninterva);

    let min, sec;
    min = Math.floor(duration / 60);
    sec = duration % 60;

    quizseconds.innerText = String(sec).padStart(2, "0");
    quizminte.innerText = String(min).padStart(2, "0");
    duration--;

    countdowninterva = setInterval(() => {
        min = Math.floor(duration / 60);
        sec = duration % 60;

        quizseconds.innerText = String(sec).padStart(2, "0");
        quizminte.innerText = String(min).padStart(2, "0");

        if (duration < 10) {
            quizseconds.parentElement.parentElement.classList.add("warning");
        } else {
            quizseconds.parentElement.parentElement.classList.remove("warning");
        }

        duration--;

        if (duration < 0) {
            clearInterval(countdowninterva);
            handelbullets(2);
            advanceToNext();
        }
    }, 1000);
};

let countdown = (duration, count) => {
    if (current_index >= count) return;

    let min, sec;
    min = Math.floor(duration / 60);
    sec = duration % 60;

    seconds.innerText = String(sec).padStart(2, "0");
    minutes.innerText = String(min).padStart(2, "0");
    duration--;

    countdowninterval = setInterval(() => {
        min = Math.floor(duration / 60);
        sec = duration % 60;

        seconds.innerText = String(sec).padStart(2, "0");
        minutes.innerText = String(min).padStart(2, "0");

        if (duration < 30) {
            seconds.parentElement.parentElement.classList.add("warning");
        }

        duration--;

        if (duration < 0) {
            con_quiz.innerHTML = "";
            con_answer.innerHTML = "";
            clearInterval(countdowninterva);
            clearInterval(countdowninterval);
            showResult();
        }
    }, 1000);
};

function showResult() {
    let total = shuffled_questions.length;
    let wrong = total - right_answers;
    let pct = total > 0 ? Math.round((right_answers / total) * 100) : 0;

    if (right_answers === total) {
        resultIcon.innerHTML = "&#9733;";
        resultTitle.innerText = "Perfect!";
        resultTitle.style.color = "#f59e0b";
    } else if (right_answers >= total / 2) {
        resultIcon.innerHTML = "&#9733;";
        resultTitle.innerText = "Good Job!";
        resultTitle.style.color = "#10b981";
    } else {
        resultIcon.innerHTML = "&#9733;";
        resultTitle.innerText = "Keep Trying!";
        resultTitle.style.color = "#ef4444";
    }

    resultScore.innerText = "You answered " + right_answers + " / " + total + " correctly";
    correctCount.innerText = right_answers;
    wrongCount.innerText = wrong;
    accuracyDisplay.innerText = pct + "%";
    resultOverlay.classList.add("active");
}

function showCategoryScreen() {
    resultOverlay.classList.remove("active");
    clearInterval(countdowninterval);
    clearInterval(countdowninterva);
    con_quiz.innerHTML = "";
    con_answer.innerHTML = "";
    categories.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    categoryGrid.innerHTML = categories.map(cat => `
        <div class="category-card" data-id="${cat.id}" tabindex="0" role="button">
            <div class="card-icon">${cat.icon}</div>
            <div class="card-title">${cat.name}</div>
            <div class="card-count">${cat.count} questions</div>
        </div>
    `).join("");

    categoryGrid.querySelectorAll(".category-card").forEach(card => {
        card.addEventListener("click", () => loadCategory(card.dataset.id));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                loadCategory(card.dataset.id);
            }
        });
    });

    categoryScreen.style.display = "block";
    quizScreen.style.display = "none";
    readyScreen.style.display = "none";
}

function loadCategory(file) {
    let cat = categories.find(c => c.id === file);
    if (!cat) return;
    currentCategory = cat.name;
    usedIndices.clear();

    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = () => {
        if (xhr.readyState === 4 && xhr.status === 200) {
            quiz_object = JSON.parse(xhr.responseText);
            readyIcon.innerText = cat.icon;
            readyTitle.innerText = cat.name;
            readyDesc.innerText = quiz_object.length + " questions available";
            categoryScreen.style.display = "none";
            quizScreen.style.display = "none";
            readyScreen.style.display = "block";
        }
    };
    xhr.open("GET", file, true);
    xhr.send();
}

startBtn.onclick = () => {
    readyScreen.style.display = "none";
    startQuiz();
};

readyBackBtn.onclick = showCategoryScreen;

playAgainBtn.onclick = () => {
    resultOverlay.classList.remove("active");
    con_quiz.innerHTML = "";
    con_answer.innerHTML = "";
    clearInterval(countdowninterval);
    clearInterval(countdowninterva);
    usedIndices.clear();
    showCategoryScreen();
};

backBtn.onclick = showCategoryScreen;

showCategoryScreen();
