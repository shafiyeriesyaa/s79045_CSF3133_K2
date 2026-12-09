/* AUTOMATIC SLIDESHOW */

let slideIndex = 0;

function showSlide(index) {
    let slides = document.querySelectorAll(".slide");
    let dots = document.querySelectorAll(".dot");

    if (index >= slides.length) {
        slideIndex = 0;
    } else if (index < 0) {
        slideIndex = slides.length - 1;
    } else {
        slideIndex = index;
    }

    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    dots.forEach(function(dot) {
        dot.classList.remove("active-dot");
    });

    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active-dot");
}

function changeSlide(direction) {
    showSlide(slideIndex + direction);
}

function currentSlide(index) {
    showSlide(index);
}

// Change image automatically every 3 seconds
setInterval(function() {
    showSlide(slideIndex + 1);
}, 3000);


/* VOLUNTEER PROGRESS */

let progress = 0;

const bar = document.getElementById("bar");
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const message = document.getElementById("progress-message");

joinButton.addEventListener("click", function() {

    if (progress < 100) {
        progress += 10;
    }

    updateProgress();

});

resetButton.addEventListener("click", function() {

    progress = 0;
    updateProgress();

});

function updateProgress() {

    bar.style.width = progress + "%";
    bar.textContent = progress + "%";

    if (progress === 0) {
        message.textContent =
            "You have not joined any activity yet.";
    } else if (progress < 100) {
        message.textContent =
            "Great! Keep participating in EcoKampus activities.";
    } else {
        message.textContent =
            "Congratulations! You have completed your participation progress!";
    }

    if (progress >= 100) {
        joinButton.disabled = true;
    } else {
        joinButton.disabled = false;
    }

}


/* FAQ COLLAPSIBLE */

const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function(button) {

    button.addEventListener("click", function() {

        this.classList.toggle("active");

        const content = this.nextElementSibling;

        content.classList.toggle("show");

        const symbol = this.querySelector("span");

        if (content.classList.contains("show")) {
            symbol.textContent = "-";
        } else {
            symbol.textContent = "+";
        }

    });

});