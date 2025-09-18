//These are the selected elements from my html by id
const form = document.getElementById("surveyForm");
const feedbackDiv = document.getElementById("formFeedback");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const satisfaction = document.getElementById("satisfaction");
const comments = document.getElementById("comments");
const results = document.getElementById("results");
const submitButton = document.getElementById("submitbtn");

submitBtn.addEventListener("submit", (e) => {
  console.log("Your form has been submitted");
  alert("form submitted");
  e.preventDefault(); // prevent page reload
});

nameInput.addEventListener("input", () => {
  feedbackDiv.textContent =
    nameInput.value.trim() === "" ? "Name is required." : "";
});
//nameInput.value.trim()->this will make an empty string false and true when it has value
// ? & : -> this checks if the value is empty
// feedbackDiv.textContent ->sends the message name is required if string is empty
if (messages.length > 0) {
  feedbackDiv.textContent = messages.join("");
} else {
  feedbackDiv.textContent = "Form Submitted successfully!";
}

nameInput.addEventListener("input", () => {
  feedbackDiv.textContent =
    nameInput.value.trim() === "" ? "Name is required." : "";
});
