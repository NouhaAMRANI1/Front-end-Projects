const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: 1
  },
  {
    question: "How many continents are there on Earth?",
    answers: ["5", "6", "7", "8"],
    correct: 2
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correct: 3
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
    correct: 2
  },
  {
    question: "What is the chemical symbol for Gold?",
    answers: ["Go", "Gd", "Au", "Ag"],
    correct: 2
  },
  {
    question: "How many sides does a hexagon have?",
    answers: ["5", "6", "7", "8"],
    correct: 1
  },
  {
    question: "What is the fastest animal on land?",
    answers: ["Lion", "Horse", "Cheetah", "Leopard"],
    correct: 2
  },
  {
    question: "Which country has the largest population?",
    answers: ["USA", "India", "China", "Brazil"],
    correct: 1
  },
  {
    question: "What year did World War II end?",
    answers: ["1943", "1944", "1945", "1946"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const startScreen    = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen   = document.getElementById('result-screen');
const startBtn       = document.getElementById('start-btn');
const nextBtn        = document.getElementById('next-btn');
const restartBtn     = document.getElementById('restart-btn');


startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;

  showScreen(questionScreen);
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  nextBtn.classList.add('hidden');

  const q = questions[currentQuestion];

  document.getElementById('question-count').textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  document.getElementById('score-display').textContent =
    `Score: ${score}`;

  const progress = ((currentQuestion) / questions.length) * 100;
  document.getElementById('progress-fill').style.width = progress + '%';

  document.getElementById('question-text').textContent = q.question;

  const grid = document.getElementById('answers-grid');
  grid.innerHTML = '';

  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.classList.add('answer-btn');
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(index));
    grid.appendChild(btn);
  });
}


function selectAnswer(selectedIndex) {
  if (answered) return; 
  answered = true;

  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll('.answer-btn');

  buttons.forEach(btn => btn.disabled = true);

  buttons[q.correct].classList.add('correct');

  if (selectedIndex !== q.correct) {
    buttons[selectedIndex].classList.add('wrong');
  } else {
    score++;
    document.getElementById('score-display').textContent = `Score: ${score}`;
  }

  nextBtn.classList.remove('hidden');

  if (currentQuestion === questions.length - 1) {
    nextBtn.textContent = 'See Results 🏆';
  }
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  showScreen(resultScreen);

  const percentage = Math.round((score / questions.length) * 100);

  document.getElementById('final-score').textContent =
    `${score} / ${questions.length}`;

  if (percentage >= 80) {
    document.getElementById('result-icon').textContent = '🏆';
    document.getElementById('result-title').textContent = 'Excellent!';
    document.getElementById('result-desc').textContent =
      'Outstanding performance! You really know your stuff!';
  } else if (percentage >= 50) {
    document.getElementById('result-icon').textContent = '👍';
    document.getElementById('result-title').textContent = 'Good Job!';
    document.getElementById('result-desc').textContent =
      'Not bad! Keep learning and you\'ll ace it next time!';
  } else {
    document.getElementById('result-icon').textContent = '📚';
    document.getElementById('result-title').textContent = 'Keep Studying!';
    document.getElementById('result-desc').textContent =
      'Don\'t give up! Review the topics and try again!';
  }

  document.getElementById('progress-fill').style.width = '100%';
}

function restartQuiz() {
  nextBtn.textContent = 'Next Question →';
  startQuiz();
}

function showScreen(screenToShow) {
  startScreen.classList.add('hidden');
  questionScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  screenToShow.classList.remove('hidden');
}
