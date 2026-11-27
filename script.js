// Default Flashcards
let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

let currentIndex = 0;
let answerVisible = false;

// HTML Elements
const cardTitle = document.getElementById("card-title");
const cardContent = document.getElementById("card-content");
const answer = document.getElementById("answer");
const showAnswerBtn = document.getElementById("show-answer");
const previousBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");
const cardNumber = document.getElementById("card-number");
const addBtn = document.getElementById("add");
const editBtn = document.getElementById("edit");
const deleteBtn = document.getElementById("delete");

// Save Flashcards
function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

// Display Flashcard
function displayCard() {

    if (flashcards.length === 0) {
        cardTitle.textContent = "No Flashcards";
        cardContent.textContent = "Click Add Card to create one.";
        answer.textContent = "";
        answer.classList.add("hidden");
        showAnswerBtn.disabled = true;
        previousBtn.disabled = true;
        nextBtn.disabled = true;
        cardNumber.textContent = "0 / 0";
        return;
    }

    showAnswerBtn.disabled = false;
    previousBtn.disabled = false;
    nextBtn.disabled = false;

    cardTitle.textContent = "Question";
    cardContent.textContent = flashcards[currentIndex].question;
    answer.textContent = flashcards[currentIndex].answer;

    answer.classList.add("hidden");
    showAnswerBtn.textContent = "Show Answer";
    answerVisible = false;

    cardNumber.textContent =
        `${currentIndex + 1} / ${flashcards.length}`;
}

// Show Answer
showAnswerBtn.addEventListener("click", function () {

    if (flashcards.length === 0) return;

    answerVisible = !answerVisible;

    answer.classList.toggle("hidden");

    showAnswerBtn.textContent =
        answerVisible ? "Hide Answer" : "Show Answer";
});

// Next Card
nextBtn.addEventListener("click", function () {

    if (flashcards.length === 0) return;

    currentIndex = (currentIndex + 1) % flashcards.length;

    displayCard();
});

// Previous Card
previousBtn.addEventListener("click", function () {

    if (flashcards.length === 0) return;

    currentIndex =
        (currentIndex - 1 + flashcards.length) % flashcards.length;

    displayCard();
});

// Add New Flashcard
addBtn.addEventListener("click", function () {

    const question = prompt("Enter your question:");

    if (question === null) return;

    if (!question.trim()) {
        alert("Question cannot be empty!");
        return;
    }

    const answerText = prompt("Enter your answer:");

    if (answerText === null) return;

    if (!answerText.trim()) {
        alert("Answer cannot be empty!");
        return;
    }

    flashcards.push({
        question: question.trim(),
        answer: answerText.trim()
    });

    currentIndex = flashcards.length - 1;

    saveCards();
    displayCard();

    alert("Flashcard added successfully!");
});

// Edit Flashcard
editBtn.addEventListener("click", function () {

    if (flashcards.length === 0) {
        alert("No flashcard available to edit!");
        return;
    }

    const newQuestion = prompt(
        "Edit Question:",
        flashcards[currentIndex].question
    );

    if (newQuestion === null) return;

    if (!newQuestion.trim()) {
        alert("Question cannot be empty!");
        return;
    }

    const newAnswer = prompt(
        "Edit Answer:",
        flashcards[currentIndex].answer
    );

    if (newAnswer === null) return;

    if (!newAnswer.trim()) {
        alert("Answer cannot be empty!");
        return;
    }

    flashcards[currentIndex] = {
        question: newQuestion.trim(),
        answer: newAnswer.trim()
    };

    saveCards();
    displayCard();

    alert("Flashcard updated successfully!");
});

// Delete Flashcard
deleteBtn.addEventListener("click", function () {

    if (flashcards.length === 0) {
        alert("No flashcards available!");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {

        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = Math.max(0, flashcards.length - 1);
        }

        saveCards();
        displayCard();

        alert("Flashcard deleted successfully!");
    }
});

// Initial Display
displayCard();