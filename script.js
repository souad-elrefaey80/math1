document.getElementById("childForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("childName").value.trim();
  const error = document.getElementById("formError");

  if (name.length < 2) {
    error.textContent = "الاسم يجب أن يحتوي على حرفين على الأقل.";
  } else {
    error.textContent = "";
    document.getElementById("activity").style.display = "block";
  }
});

function generateProblem(type) {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  let question = "";
  let answer = 0;

  if (type === "add") {
    question = `${num1} + ${num2} = ؟`;
    answer = num1 + num2;
  } else {
    question = `${Math.max(num1, num2)} - ${Math.min(num1, num2)} = ؟`;
    answer = Math.max(num1, num2) - Math.min(num1, num2);
  }

  document.getElementById("problemArea").innerHTML = `
    <p>${question}</p>
    <input type="number" id="userAnswer">
    <button onclick="checkAnswer(${answer})">تحقق</button>
    <p id="feedback"></p>
  `;
}

function checkAnswer(correct) {
  const userAnswer = parseInt(document.getElementById("userAnswer").value);
  const feedback = document.getElementById("feedback");

  if (userAnswer === correct) {
    feedback.textContent = "أحسنت! الإجابة صحيحة 🎉";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "حاول مرة أخرى 😅";
    feedback.style.color = "red";
  }
}
