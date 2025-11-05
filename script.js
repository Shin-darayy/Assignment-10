// Correct answers
const answers = {
  q1: "Black",
  q2: "Lagos",
  q3: "Cooking",
  q4: "Asun rice",
  q5: "Software Developer"
};

// Get elements
const submitBtn = document.getElementById("submitQuiz");
const tryAgainBtn = document.getElementById("tryAgain");
const result = document.getElementById("result");
const form = document.getElementById("quizForm");

// Function to check answers
function checkQuiz() {
  let score = 0;
  let total = Object.keys(answers).length;

  // Loop through each question
  for (let key in answers) {
    const selected = document.querySelector(`input[name="${key}"]:checked`);
    if (selected && selected.value === answers[key]) {
      score++;
    }
  }

  // Display the result
  result.textContent = `You got ${score} out of ${total} correct!`;

  // Change background color based on score
  if (score === total) {
    document.body.style.backgroundColor = "#f6b9eeff"; // green
    result.textContent += " 🎉 Perfect score! You really know me!";
  } else if (score >= 3) {
    document.body.style.backgroundColor = "#fff59d"; // yellow
    result.textContent += " 😊 Nice try! You know me pretty well.";
  } else {
    document.body.style.backgroundColor = "#ff8b80a9"; // red
    result.textContent += " 😅 Try again, you’ll get it next time!";
  }

  // Show try again button
  tryAgainBtn.style.display = "inline-block";
  submitBtn.style.display = "none";
}

// Function to reset quiz
function resetQuiz() {
  form.reset();
  result.textContent = "";
  document.body.style.backgroundColor = "#f6f8fb";
  submitBtn.style.display = "inline-block";
  tryAgainBtn.style.display = "none";
}

// Event listeners
if (submitBtn) submitBtn.addEventListener("click", checkQuiz);
if (tryAgainBtn) tryAgainBtn.addEventListener("click", resetQuiz);
