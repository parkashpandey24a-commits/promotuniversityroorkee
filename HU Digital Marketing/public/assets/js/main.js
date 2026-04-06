const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

async function postForm(url, payload) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
  const messageEl = form.querySelector(".form-message");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = form.email.value.trim();

    if (!isValidEmail(email)) {
      messageEl.textContent = "Please enter a valid email address.";
      return;
    }

    messageEl.textContent = "Submitting...";

    try {
      const result = await postForm("/api/newsletter", { email });
      messageEl.textContent = result.message || "Subscribed successfully.";
      form.reset();
    } catch (error) {
      messageEl.textContent = "Something went wrong. Please try again.";
    }
  });
});

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  const messageEl = contactForm.querySelector(".form-message");

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = {
      name: contactForm.name.value.trim(),
      email: contactForm.email.value.trim(),
      course: contactForm.course.value.trim(),
      message: contactForm.message.value.trim()
    };

    if (!formData.name || !formData.email || !formData.course || !formData.message) {
      messageEl.textContent = "Please fill in all fields before submitting.";
      return;
    }

    if (!isValidEmail(formData.email)) {
      messageEl.textContent = "Please enter a valid email address.";
      return;
    }

    messageEl.textContent = "Sending your enquiry...";

    try {
      const result = await postForm("/api/contact", formData);
      messageEl.textContent = result.message || "Your enquiry has been submitted.";
      contactForm.reset();
    } catch (error) {
      messageEl.textContent = "Unable to submit right now. Please try again shortly.";
    }
  });
}
