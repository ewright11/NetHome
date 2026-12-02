
async function controlLED(action) {
    const responseText = document.getElementById("response");

    const buttons = document.querySelectorAll(
        ".button-group button, #brightness-button"
    );

    buttons.forEach(button => button.disabled = true);
    responseText.textContent = "Sending command...";

    try {
        const response = await fetch(`/led/${action}`, {
            method: "POST"
        });

        const data = await response.json();

        if (response.ok && data.success) {
            const brightness = action === "on" ? 100 : 0;

            document.getElementById("brightness").value =
                brightness;

            updateBrightnessLabel(brightness);
            updateLightDisplay(brightness);

            responseText.textContent =
                `${response.status} OK - ${data.response}`;
        } else {
            document.getElementById("led-status")
                .textContent = "Status: Unknown";

            responseText.textContent =
                `Error ${response.status}: ${
                    data.error || data.response
                }`;
        }

    } catch (error) {
        document.getElementById("led-status")
            .textContent = "Status: Unknown";

        responseText.textContent =
            "Communication error: " + error.message;

    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}


function updateBrightnessLabel(value) {
    document.getElementById("brightness-value")
        .textContent = value + "%";
}


function updateLightDisplay(brightness) {
    const indicator = document.getElementById("light-indicator");
    const status = document.getElementById("led-status");

    if (brightness === 0) {
        indicator.classList.remove("active");
        indicator.style.background = "";
        indicator.style.boxShadow = "";

        status.textContent = "Status: OFF";
    } else {
        indicator.classList.add("active");

        indicator.style.background =
            `rgba(250, 204, 21, ${brightness / 100})`;

        indicator.style.boxShadow =
            `0 0 ${brightness * 0.35}px #facc15`;

        status.textContent =
            `Status: ON (${brightness}%)`;
    }
}


async function setBrightness() {
    const brightness = Number(
        document.getElementById("brightness").value
    );

    const responseText = document.getElementById("response");
    const buttons = document.querySelectorAll(
        ".button-group button, #brightness-button"
    );

    buttons.forEach(button => button.disabled = true);
    responseText.textContent = "Sending brightness command...";

    try {
        const response = await fetch("/led/brightness", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                brightness: brightness
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            updateLightDisplay(brightness);

            responseText.textContent =
                `${response.status} OK - ${data.response}`;
        } else {
            document.getElementById("led-status")
                .textContent = "Status: Unknown";

            responseText.textContent =
                `Error ${response.status}: ${
                    data.error || data.response
                }`;
        }

    } catch (error) {
        document.getElementById("led-status")
            .textContent = "Status: Unknown";

        responseText.textContent =
            "Communication error: " + error.message;

    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}
