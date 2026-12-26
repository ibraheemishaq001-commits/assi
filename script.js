// Get the form elements
const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const schoolName = document.getElementById("schoolName");
const course = document.getElementById("course");

// Get the card elements
const cardResult = document.getElementById("cardResult");

const cardStudentName = document.getElementById("cardStudentName");
const cardSchoolName = document.getElementById("cardSchoolName");
const cardCourse = document.getElementById("cardCourse");

// Get the message element
const formMessage = document.getElementById("formMessage");

// Listen for form submission
studentForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = studentName.value.trim();
    const school = schoolName.value.trim();
    const studentCourse = course.value.trim();

    // Check if any field is empty
    if (name === "" || school === "" || studentCourse === "") {

        formMessage.textContent = "Please fill in all fields.";

        cardResult.hidden = true;

        return;
    }

    // Display student information
    cardStudentName.textContent = name;
    cardSchoolName.textContent = school;
    cardCourse.textContent = studentCourse;

    // Hide error message
    formMessage.textContent = "";

    // Show the student card
    cardResult.hidden = false;

});