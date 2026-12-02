async function controlLED(action) {
    const responseText = document.getElementById("response");
    const status = document.getElementById("led-status");
    const indicator = document.getElementById("light-indicator");
    const buttons = document.querySelectorAll(".button-group button");

    buttons.forEach(button => button.disabled = true);
    responseText.textContent = "Sending command...";

    try {
        const response = await fetch(`/led/${action}`, {
            method: "POST"
        });

        const data = await response.json();

        if (response.ok && data.success) {
            responseText.textContent =
                `${response.status} OK - ${data.response}`;

            if (action === "on") {
                indicator.classList.add("active");
                status.textContent = "Status: ON";
            } else {
                indicator.classList.remove("active");
                status.textContent = "Status: OFF";
            }
        } else {
            status.textContent = "Status: Unknown";
            indicator.classList.remove("active");

            responseText.textContent =
                `Error ${response.status}: ${
                    data.error || data.response
                }`;
        }

    } catch (error) {
        status.textContent = "Status: Unknown";
        indicator.classList.remove("active");
        responseText.textContent =
            "Communication error: " + error.message;

    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}
