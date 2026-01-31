const questions = [
  {
    q: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text Machine", "Hyper Tool"],
    answer: 0
  },
  {
    q: "CSS used for?",
    options: ["Logic", "Styling", "Database"],
    answer: 1
  },
  {
    q: "JavaScript is?",
    options: ["Markup", "Programming Language", "Design Tool"],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  answered = false;

  document.getElementById("question").innerText = questions[index].q;

  let answers = "";
  questions[index].options.forEach((opt, i) => {
    answers += `<div class="option" onclick="select(${i}, this)">${opt}</div>`;
  });

  document.getElementById("answers").innerHTML = answers;
}

function select(i, el) {
  if(answered) return;

  answered = true;

  const correct = questions[index].answer;

  if(i === correct) {
    el.style.background = "#22c55e";
    score++;
  } else {
    el.style.background = "#ef4444";
    document.querySelectorAll(".option")[correct].style.background = "#22c55e";
  }
}

function nextQuestion() {
  if(!answered) return alert("Select an answer");

  index++;

  if(index < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz").innerHTML =
      `<h2>Your Score: ${score}/${questions.length}</h2>`;
  }
}

loadQuestion();
