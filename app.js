let quizQuestions = [
    {
        question: "Which HTML element is used to define important text?",
        opt1: "<strong>",
        opt2: "<b>",
        opt3: "<em>",
        opt4: "<mark>",
        answer: "<strong>"
    },
    {
        question: "Which CSS property controls the spacing inside an element’s border?",
        opt1: "margin",
        opt2: "padding",
        opt3: "spacing",
        opt4: "border-spacing",
        answer: "padding"
    },
    {
        question: "Which value of the position property positions an element relative to the browser window?",
        opt1: "static",
        opt2: "absolute",
        opt3: "fixed",
        opt4: "relative",
        answer: "fixed"
    },
    {
        question: "Which HTML attribute loads a script after HTML parsing?",
        opt1: "async",
        opt2: "delay",
        opt3: "defer",
        opt4: "load",
        answer: "defer"
    },
    {
        question: "In JavaScript, what is the result of typeof null?",
        opt1: "null",
        opt2: "undefined",
        opt3: "object",
        opt4: "number",
        answer: "object"
    },
    {
        question: "Which CSS unit is relative to the root element’s font size?",
        opt1: "em",
        opt2: "rem",
        opt3: "vh",
        opt4: "%",
        answer: "rem"
    },
    {
        question: "Which HTML element is used to embed JavaScript code?",
        opt1: "<js>",
        opt2: "<code>",
        opt3: "<javascript>",
        opt4: "<script>",
        answer: "<script>"
    },
    {
        question: "Which CSS property is used to create a transition effect?",
        opt1: "transform",
        opt2: "animation",
        opt3: "transition",
        opt4: "effect",
        answer: "transition"
    },
    {
        question: "What does event.preventDefault() do?",
        opt1: "Stops event bubbling",
        opt2: "Reloads the page",
        opt3: "Prevents default browser action",
        opt4: "Removes event listener",
        answer: "Prevents default browser action"
    },
    {
        question: "Which HTML element is used to display the largest heading?",
        opt1: "<h6>",
        opt2: "<head>",
        opt3: "<h1>",
        opt4: "<header>",
        answer: "<h1>"
    }
];

let questionNum = 0;
let correctQuestions = 0;

let questionBox = document.querySelector(".question");
let options = document.querySelectorAll(".option");

function loadQuestion() {
    let q = quizQuestions[questionNum];
    // console.log(q)
    questionBox.innerText = q.question;
    options[0].innerText = q.opt1;
    options[1].innerText = q.opt2;
    options[2].innerText = q.opt3;
    options[3].innerText = q.opt4;

    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove("selected");
    }
}

for (let i = 0; i < options.length; i++) {
    options[i].onclick = function () {
        let alreadySelected = document.querySelector(".selected");
        if (alreadySelected) {
            alreadySelected.classList.remove("selected");
        }
        options[i].classList.add("selected");
    };
}

function next() {
    let selected = document.querySelector(".selected");
    if (!selected) {
        alert("Please select an answer!");
        return;
    }

    if (selected.innerHTML == quizQuestions[questionNum].answer) {
        correctQuestions++;
    }
    questionNum++;
    if (questionNum == quizQuestions.length) {
        document.querySelector(".main-div").innerHTML =
            `<h2>Your Score: ${correctQuestions} / ${quizQuestions.length}</h2>`;
        return;
    }
    loadQuestion();
}
loadQuestion();
