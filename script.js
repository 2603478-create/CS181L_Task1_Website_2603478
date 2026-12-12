
// Select the theme button
const themeBtn = document.getElementById("themeBtn");

// Change website theme when button is clicked
themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeBtn.textContent = "Switch to Light Theme";
    } else {
        themeBtn.textContent = "Switch to Dark Theme";
    }
});
