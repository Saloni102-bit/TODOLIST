// ================================
// DYNAMIC TO-DO LIST
// ================================

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task before adding it to the dashboard.");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button onclick="removeTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

// Remove Task

function removeTask(button) {
    button.parentElement.remove();
}


// ================================
// CONTACT FORM VALIDATION
// ================================

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let name =
        document.getElementById("name").value.trim();

    let email =
        document.getElementById("email").value.trim();

    let message =
        document.getElementById("message").value.trim();

    let error =
        document.getElementById("error");

    // Email Pattern

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Required Fields Check

    if (
        name === "" ||
        email === "" ||
        message === ""
    ) {

        error.style.color = "red";

        error.innerHTML =
         "Please complete all required fields."
        return;
    }

    // Email Validation

    if (!emailPattern.test(email)) {

        error.style.color = "red";

        error.innerHTML =
          "Please provide a valid email address."
        return;
    }

    // Success Message

    error.style.color = "green";

    error.innerHTML =
      "Thank you! Your message has been submitted successfully."
    // Reset Form

    document
        .getElementById("contactForm")
        .reset();

});