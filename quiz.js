// Prompt Quizzer - A Quiz Game

// Array of quiz questions and their correct answers
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "What is the capital of India?", answer: "New Delhi" },
  { question: "Which language adds interactivity to web pages?", answer: "JavaScript" },
  { question: "What does the H in HTML stand for?", answer: "Hyper" },
  { question: "Which is the largest ocean on Earth?", answer: "Pacific" },
  { question: "How many days are there in a leap year?", answer: "366" },
  { question: "Which gas do plants absorb from the air? (name or formula: CO2)", answer: "CO2", alternative: "Carbon Dioxide" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" }
];

// Convert text to lowercase and remove extra spaces
function normalize(text) {
  return text.toLowerCase().trim();
}

// Check whether the user's answer is correct
function isCorrect(userAnswer, item) {
  // prompt() returns null if the user presses Cancel
  if (userAnswer === null) {
    return false;
  }

  const input = normalize(userAnswer);

  if (input === normalize(item.answer)) {
    return true;
  } else if (item.alternative && input === normalize(item.alternative)) {
    return true;
  } else {
    return false;
  }
}

// Return a message based on the final score
function getResultMessage(score, total) {
  if (score === total) {
    return "Excellent! You got everything right.";
  } else if (score >= total / 2) {
    return "Good job! Keep practising.";
  } else {
    return "Better luck next time!";
  }
}

// Run the quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const item = quizQuestions[i];
    const userAnswer = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + item.question
    );

    if (isCorrect(userAnswer, item)) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + item.answer);
    }
  }

  alert(
    "Quiz Over! Your final score is " + score + " out of " + quizQuestions.length +
    ".\n" + getResultMessage(score, quizQuestions.length)
  );
  console.log("Final score: " + score + "/" + quizQuestions.length);
}

// Start the quiz
runQuiz();