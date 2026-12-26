
/* REGISTER.JS */

const form = document.querySelector("#register-form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        // Check required information
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Get registration information
        const formData = new FormData(form);

        // Save registration details
        const details = new URLSearchParams(formData);

        // Redirect to payment page
        window.location.href =
            "payment.html?" + details.toString();

    });

}
