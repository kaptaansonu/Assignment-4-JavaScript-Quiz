
var quizQuestions = [
  {
    question: "What is the capital of India?",
    answer: "new delhi"
  },
  {
    question: "What is 10 + 5?",
    answer: "15"
  },
  {
    question: "How many months are in a year?",
    answer: "12"
  },
  {
    question: "What is the national animal of India?",
    answer: "tiger"
  },
  {
    question: "How many legs does a dog have?",
    answer: "4"
  }
];

// Define the quiz function
function runQuiz() {

  // Initialize score
  var score = 0;

  // Loop through all questions
  for (var i = 0; i < quizQuestions.length; i++) {

    var userAnswer = prompt(quizQuestions[i].question);

    if (userAnswer !== null) {

      var cleanAnswer = userAnswer.toLowerCase().trim();
      var correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

      if (cleanAnswer === correctAnswer) {
        score = score + 1;
        alert("Correct!");
      } else {
        alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
      }

    } else {
      alert("You skipped this question. The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Display final score
  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
