document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. AUTOMATIC IMAGE SLIDESHOW
    // =====================================

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {

        if (slides.length === 0) return;

        slides.forEach(function (slide) {
            slide.style.display = "none";
        });

        dots.forEach(function (dot) {
            dot.classList.remove("active");
        });

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].style.display = "block";

        if (dots[currentSlide]) {
            dots[currentSlide].classList.add("active");
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function startSlideshow() {
        slideTimer = setInterval(nextSlide, 3000);
    }

    function resetSlideshow() {
        clearInterval(slideTimer);
        startSlideshow();
    }

    if (slides.length > 0) {

        showSlide(0);
        startSlideshow();

        dots.forEach(function (dot, index) {

            dot.addEventListener("click", function () {
                showSlide(index);
                resetSlideshow();
            });

        });
    }


    // =====================================
    // 2. PROGRESS BAR
    // =====================================

    const progressBar = document.getElementById("progressBar");
    const increaseButton = document.getElementById("increaseBtn");
    const resetButton = document.getElementById("resetBtn");

    let progress = 0;

    function updateProgress() {

        progressBar.style.width = progress + "%";
        progressBar.textContent = progress + "%";
    }

    increaseButton.addEventListener("click", function () {

        if (progress < 100) {

            progress += 10;

            if (progress > 100) {
                progress = 100;
            }

            updateProgress();

            if (progress === 100) {
                alert("Congratulations! You have reached 100%!");
            }
        }

    });

    resetButton.addEventListener("click", function () {

        progress = 0;
        updateProgress();

    });


    // =====================================
    // 3. FAQ COLLAPSIBLE
    // =====================================

    const collapsibles = document.querySelectorAll(".collapsible");

    collapsibles.forEach(function (button) {

        button.addEventListener("click", function () {

            const content = this.nextElementSibling;
            const icon = this.querySelector("span");

            const isOpen = content.style.display === "block";

            // Close all FAQ contents
            document.querySelectorAll(".faq-content").forEach(
                function (item) {
                    item.style.display = "none";
                }
            );

            // Reset all FAQ icons
            document.querySelectorAll(".collapsible span").forEach(
                function (item) {
                    item.textContent = "+";
                }
            );

            // Open selected FAQ
            if (!isOpen) {

                content.style.display = "block";

                if (icon) {
                    icon.textContent = "−";
                }
            }

        });

    });


    // =====================================
    // 4. SIGNUP FORM
    // =====================================

    const signupForm = document.getElementById("signupForm");

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();

        if (name === "" || email === "") {

            alert("Please fill in all required fields.");
            return;
        }

        alert(
            "Welcome to Wanderly, " + name +
            "! Thank you for subscribing."
        );

        signupForm.reset();

    });


    // =====================================
    // 5. SMOOTH SCROLLING
    // =====================================

    const navigationLinks = document.querySelectorAll(".side-nav a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    // =====================================
    // 6. ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll(
        "#home, #about, #gallery, #profile, #contact"
    );

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            if (window.scrollY >= section.offsetTop - 150) {
                currentSection = section.getAttribute("id");
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();


    // =====================================
    // 7. WELCOME MESSAGE
    // =====================================

    console.log("Welcome to Wanderly!");

});