// Import readline to get user input from the terminal
const readline = ("readline");

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const questions = [
  {
    question: "What does HTML stand for?",
    choices: [
      "A. HyperText Markup Language",
      "B. HighText Machine Language",
      "C. HyperLoop Machine Language"
    ],
    correct: "A"
  },
  {
    question: "Which keyword creates a constant in JavaScript?",
    choices: [
      "A. var",
      "B. let",
      "C. const"
    ],
    correct: "C"
  },
  {
    question: "Which function stops a timer in JavaScript?",
    choices: [
      "A. clearInterval()",
      "B. stopInterval()",
      "C. endInterval()"
    ],
    correct: "A"
  }
];

// GAME VARIABLES


let currentIndex = 0;
let score = 0;
let timer;
const TIME_LIMIT = 10;


// START GAME


function startGame() {
  console.clear();
  console.log("Welcome to the Quiz Game!");
  console.log("You have 10 seconds to answer each question.");

  showQuestion();
}


function showQuestion() {

  // Loop ends when all questions are answered
  if (currentIndex >= questions.length) {
    endGame();
    return;
  }

  const currentQuestion = questions[currentIndex];

  console.log(`Question ${currentIndex + 1}`);
  console.log(currentQuestion.question);

  // ARRAY ITERATION METHOD (map)
  currentQuestion.choices.map(choice => {
    console.log(choice);
  });

  startTimer();

  rl.question("\nYour answer (A, B, or C): ", (input) => {
    clearInterval(timer);
    checkAnswer(input.toUpperCase());
  });
}


function startTimer() {
  let timeLeft = TIME_LIMIT;

  timer = setInterval(() => {
    timeLeft--;

    if (timeLeft === 0) {
      clearInterval(timer);
      console.log("\n⏰ Time is up!");
      currentIndex++;
      showQuestion();
    }
  }, 1000);
}

// ANSWER


function checkAnswer(userAnswer) {
  const correctAnswer = questions[currentIndex].correct;

  if (userAnswer === correctAnswer) {
    console.log("Correct!");
    score++;
  } else {
    console.log(`Incorrect. The correct answer was ${correctAnswer}.`);
  }

  currentIndex++;
  showQuestion();
}


function endGame() {
  console.log(" Quiz Complete!");
  console.log(`Your final score: ${score} / ${questions.length}`);
  rl.close();
}


startGame();
