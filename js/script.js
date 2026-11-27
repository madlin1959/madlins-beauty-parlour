
/* =====================================
   MADLIN'S BEAUTY PARLOUR
   CONTACT FORM - EMAILJS
===================================== */

// Initialize EmailJS only on pages that load the EmailJS library
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: "QZ1Vh3-mFft_4qWYl"
    });
}

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formMessage.textContent = "";

        emailjs.sendForm(
            "service_1kogr8k",
            "template_bgoba5d",
            contactForm
        )
        .then(function () {

            formMessage.textContent =
                "Thank you! Your message has been sent successfully.";

            contactForm.reset();

        })
        .catch(function (error) {

            console.error("EmailJS error:", error);

            formMessage.textContent =
                "Sorry, your message could not be sent. Please try again or contact us on WhatsApp.";

        })
        .finally(function () {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        });

    });

}



/* =====================================
   MADLIN'S BEAUTY PARLOUR
   WHATSAPP BOOKING FORM
===================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    const appointmentDate = document.getElementById("appointmentDate");

    // Prevent customers from selecting a past date
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    appointmentDate.min = localToday;

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const customerName = document.getElementById("customerName").value.trim();
        const customerPhone = document.getElementById("customerPhone").value.trim();
        const service = document.getElementById("service").value;
        const date = appointmentDate.value;
        const time = document.getElementById("appointmentTime").value;
        const message = document.getElementById("bookingMessage").value.trim();

        if (date < localToday) {
            alert("Please select today or a future appointment date.");
            return;
        }

        const whatsappMessage =
            "Hello Madlin's Beauty Parlour! I would like to request an appointment.\n\n" +
            "Name: " + customerName + "\n" +
            "Phone: " + customerPhone + "\n" +
            "Service: " + service + "\n" +
            "Preferred Date: " + date + "\n" +
            "Preferred Time: " + time + "\n" +
            "Additional Message: " + (message || "None") +
            "\n\nPlease confirm your availability. I understand this request is not yet a confirmed booking.";

        const whatsappURL =
            "https://wa.me/254119032869?text=" +
            encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;
    });
}



/* =====================================
   MOBILE NAVIGATION FUNCTIONALITY
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after selecting a page
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        });

    });

}


