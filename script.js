console.log("MARVETECH JavaScript is working");

const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const formData = new FormData(form);

        // Get the information from your contact form
        const templateParams = {
            name: formData.get("name") || "",
            email: formData.get("email") || "",
            Phone: formData.get("phone") || formData.get("Phone") || "",
            Service: formData.get("service") || formData.get("Service") || "",
            message: formData.get("message") || "",
            time: formData.get("time") || ""
        };

        console.log("Form information:", templateParams);

        // Basic validation
        if (!templateParams.name) {
            alert("Please enter your name.");
            return;
        }

        if (!templateParams.email) {
            alert("Please enter your email.");
            return;
        }

        if (!templateParams.Phone) {
            alert("Please enter your phone number.");
            return;
        }

        if (!templateParams.Service) {
            alert("Please select a service.");
            return;
        }

        if (!templateParams.message) {
            alert("Please enter your message.");
            return;
        }

        try {
            const response = await fetch(
                "https://api.emailjs.com/api/v1.0/email/send",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        service_id: "service_vsgasco",
                        template_id: "template_5vl06gw",
                        user_id: "waFEcNg1nJAjmBP4Q",
                        template_params: templateParams
                    })
                }
            );

            if (response.ok) {
                alert("Message sent successfully!");

                // Clear the form
                form.reset();
            } else {
                const error = await response.text();

                console.error("EmailJS Error:", error);

                alert("EmailJS ERROR: " + error);
            }

        } catch (error) {
            console.error("Connection Error:", error);

            alert(
                "Unable to send your message. Please check your internet connection and try again."
            );
        }
    });
} else {
    console.error("Contact form with ID 'contact-form' was not found.");
}