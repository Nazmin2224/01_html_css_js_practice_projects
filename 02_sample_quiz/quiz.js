const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: 2
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: 1
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 2
  }
];

const quizForm = document.getElementById("quizForm");
const scoreElement = document.getElementById("score");
const submitButton = document.getElementById("submitButton");

function loadQuestions() {
  questions.forEach((q, qIndex) => {
    const block = document.createElement("div");
    block.classList.add("question-block");

    const questionTitle = document.createElement("p");
    questionTitle.textContent = `${qIndex + 1}. ${q.question}`;
    block.appendChild(questionTitle);

    q.options.forEach((option, oIndex) => {
      const optionId = `q${qIndex}_o${oIndex}`;

      const label = document.createElement("label");
      label.setAttribute("for", optionId);
      label.textContent = `${String.fromCharCode(65 + oIndex)}. ${option}`;
      
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question${qIndex}`;
      input.id = optionId;
      input.value = oIndex;

      const optionDiv = document.createElement("div");
      optionDiv.classList.add("option");
      optionDiv.appendChild(input);
      optionDiv.appendChild(label);
      block.appendChild(optionDiv);
    });

    const feedback = document.createElement("div");
    feedback.classList.add("feedback");
    feedback.id = `feedback${qIndex}`;
    block.appendChild(feedback);

    quizForm.appendChild(block);
  });
}

submitButton.addEventListener("click", () => {
  let score = 0;

  questions.forEach((q, qIndex) => {
    const selected = document.querySelector(`input[name="question${qIndex}"]:checked`);
    const feedback = document.getElementById(`feedback${qIndex}`);

    if (!selected) {
      feedback.textContent = "Please select an option.";
      feedback.style.color = "orange";
      return;
    }

    const selectedIndex = parseInt(selected.value);
    if (selectedIndex === q.answer) {
      feedback.textContent = "Correct!";
      feedback.style.color = "green";
      score++;
    } else {
      feedback.textContent = `Incorrect! Correct answer is ${String.fromCharCode(65 + q.answer)}.`;
      feedback.style.color = "red";
    }
  });

  scoreElement.textContent = `Your Score: ${score}/${questions.length}`;
});

loadQuestions();
