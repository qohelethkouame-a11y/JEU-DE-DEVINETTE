const questions = [

    {
        question: "Quelle est la capitale de la Côte d'Ivoire ?",
        answers: ["Abidjan", "Yamoussoukro", "Bouaké", "Korhogo"],
        correct: 1
    },

    {
        question: "Quel pays est le plus grand d'Afrique ?",
        answers: ["Algérie", "Nigeria", "Congo", "Soudan"],
        correct: 0
    },

    {
        question: "Quel fleuve traverse plusieurs pays d'Afrique de l'Ouest ?",
        answers: ["Nil", "Niger", "Congo", "Zambèze"],
        correct: 1
    },

    {
        question: "Quelle langue officielle parle-t-on en Côte d'Ivoire ?",
        answers: ["Anglais", "Espagnol", "Français", "Portugais"],
        correct: 2
    },

    {
        question: "Quel est le plus haut sommet d'Afrique ?",
        answers: ["Mont Kenya", "Kilimandjaro", "Mont Cameroun", "Atlas"],
        correct: 1
    },

    {
        question: "Quel pays africain est célèbre pour les pyramides de Gizeh ?",
        answers: ["Maroc", "Égypte", "Éthiopie", "Tunisie"],
        correct: 1
    },

    {
        question: "Quelle ville ivoirienne est la capitale économique ?",
        answers: ["Abidjan", "Yamoussoukro", "San Pedro", "Daloa"],
        correct: 0
    },

    {
        question: "Quel océan borde la Côte d'Ivoire ?",
        answers: ["Océan Pacifique", "Océan Atlantique", "Océan Indien", "Mer Rouge"],
        correct: 1
    },

    {
        question: "Quel animal est symbole de la Côte d'Ivoire ?",
        answers: ["Éléphant", "Lion", "Girafe", "Zèbre"],
        correct: 0
    },

    {
        question: "Quel pays africain organise souvent le festival FESPACO du cinéma ?",
        answers: ["Burkina Faso", "Mali", "Sénégal", "Ghana"],
        correct: 0
    }

];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultElement = document.getElementById("result");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");

function showQuestion() {

    let q = questions[currentQuestion];

    questionElement.innerText = q.question;

    answersElement.innerHTML = "";

    q.answers.forEach((answer, index) => {

        let button = document.createElement("button");
        button.innerText = answer;

        button.onclick = () => selectAnswer(index);

        answersElement.appendChild(button);

    });

    updateProgress();

}

function selectAnswer(index) {

    if (index === questions[currentQuestion].correct) {
        score++;
    }

    nextBtn.style.display = "block";

}

nextBtn.onclick = () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();
        nextBtn.style.display = "none";

    } else {

        showResult();

    }

}

function updateProgress() {

    let progress = ((currentQuestion) / questions.length) * 100;

    progressBar.style.width = progress + "%";

}

function showResult() {

    questionElement.style.display = "none";
    answersElement.style.display = "none";
    nextBtn.style.display = "none";

    let message = "";

    if (score <= 4) {
        message = "Tu peux encore apprendre sur l’Afrique !";
    }
    else if (score <= 7) {
        message = "Bon niveau !";
    }
    else {
        message = "Excellent ! Tu connais bien l’Afrique et la Côte d’Ivoire !";
    }

    resultElement.innerHTML = "Score : " + score + "/10 <br>" + message;

    resultElement.classList.remove("hidden");

    restartBtn.classList.remove("hidden");

}

restartBtn.onclick = () => {

    currentQuestion = 0;
    score = 0;

    questionElement.style.display = "block";
    answersElement.style.display = "flex";

    resultElement.classList.add("hidden");
    restartBtn.classList.add("hidden");

    showQuestion();

}

showQuestion();