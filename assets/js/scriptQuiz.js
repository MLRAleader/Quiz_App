const questions = [
  {
    question1: "What the usage of <script> html tag",
    answers: [
      { text: "To link Js file with one html.", correct: false },
      { text: "To link Js file with one DOM.", correct: false },
      { text: "To link Js file with one css.", correct: false },
      { text: "To link Js file with one html page.", correct: true },
    ],
  },
  {
    question2: "What the difference between 'textContent' and 'innerHTML'?",
    answers: [
      { text: "It's the same thing.", correct: false },
      {
        text: "innerHTML can modify all web page, textContent only the text.",
        correct: true,
      },
      { text: "To link Js file with one css.", correct: false },
      { text: "TextContent can modify all web page.", correct: false },
    ],
  },
  {
    question3: "querySelector() - what is it for?",
    answers: [
      { text: "To link Js file with one html.", correct: false },
      { text: "To link Js file with one DOM.", correct: false },
      { text: "To select elements in the DOM.", correct: true },
      { text: "To link Js file with one css.", correct: false },
    ],
  },
  {
    question4: "Element.classList - what is it for?",
    answers: [
      { text: "To link Js file with one html.", correct: false },
      { text: "To manipulate the class attribute of an element.", correct: true },
      { text: "To link Js file with one DOM.", correct: false },
      { text: "To link Js file with one css.", correct: false },
    ],
  },
];

let score = 0;
let answered = false;
let currentQuestionIndex = 0;
const questionEl = document.getElementById("question");
const answerButtonsDiv = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

function showQuestion(index) {
  // Nettoyer l’ancienne question
  answerButtonsDiv.innerHTML = "";
  nextButton.style.display = "none";

  const questionObj = questions[index];
  const questionKey = Object.keys(questionObj)[0];

  // Afficher la question
  questionEl.innerText = questionKey + " : " + questionObj[questionKey];

  // Créer les boutons de réponses
  questionObj.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "btn";
    button.innerText = answer.text;

    button.addEventListener("click", () => {
      // Mauvaise réponse
      if (!answer.correct) {
        button.style.backgroundColor = "red";
      }
      //Ajouter le score si la réponse est correcte
      if (answer.correct) {
        score++;
        document.getElementById("score").innerText = score;
        button.style.backgroundColor = "green";
        button.style.color = "white";
      } else {
        button.style.backgroundColor = "red";
        button.style.color = "white";
      }
      // Montrer la bonne réponse
      const allButtons = document.querySelectorAll(".btn");
      questionObj.answers.forEach((ans, i) => {
        if (ans.correct) {
          allButtons[i].style.backgroundColor = "green";
          allButtons[i].style.color = "white";
        }
      });

      // Bloquer tous les boutons
      allButtons.forEach((btn) => (btn.disabled = true));

      // Afficher bouton Next
      nextButton.style.display = "block";
    });

    answerButtonsDiv.appendChild(button);
  });
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion(currentQuestionIndex);
  } else {
    questionEl.innerText = "Quiz over 🎉";
    answerButtonsDiv.innerHTML = "";
    nextButton.style.display = "none";
    const finalScore = document.createElement("p");
    finalScore.innerText = `Your final score is ${score} out of ${questions.length}`;
    answerButtonsDiv.appendChild(finalScore);
      restartButton.style.display = "block"; 
  }
});

const restartButton = document.getElementById("restart-btn");
restartButton.addEventListener("click", () => {
  score = 0;
  currentQuestionIndex = 0; 
  document.getElementById("score").innerText = score;
  restartButton.style.display = "none"; 
  showQuestion(currentQuestionIndex);
});

showQuestion(currentQuestionIndex);
