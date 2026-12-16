document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------------------------
   * 1. INTERACTIVE SERVICE CATEGORY FILTER
   * ----------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceItems = document.querySelectorAll(".service-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update active button styling
      filterButtons.forEach((btn) => {
        btn.classList.remove("btn-primary", "active");
        btn.classList.add("btn-outline-primary");
      });
      button.classList.remove("btn-outline-primary");
      button.classList.add("btn-primary", "active");

      // Show/hide service cards matching selected category
      const selectedCategory = button.getAttribute("data-filter");
      serviceItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        if (selectedCategory === "all" || itemCategory === selectedCategory) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });

  /* -----------------------------------------------------------
   * 2. BOOTSTRAP CLIENT-SIDE FORM VALIDATION & SUBMISSION
   * ----------------------------------------------------------- */
  const inquiryForm = document.getElementById("inquiryForm");
  const successAlert = document.getElementById("formSuccessAlert");

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!inquiryForm.checkValidity()) {
      inquiryForm.classList.add("was-validated");
      return;
    }

    // Display confirmation message and reset form
    successAlert.classList.remove("d-none");
    inquiryForm.reset();
    inquiryForm.classList.remove("was-validated");

    // Auto-hide alert after 6 seconds
    setTimeout(() => {
      successAlert.classList.add("d-none");
    }, 6000);
  });

  /* -----------------------------------------------------------
   * 3. AUTO-CLOSE MOBILE NAVBAR ON LINK CLICK
   * ----------------------------------------------------------- */
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("navbarNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
});