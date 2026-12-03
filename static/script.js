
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


async function controlBuzzer(action) {
    const responseText = document.getElementById("response");
    const status = document.getElementById("buzzer-status");
    const indicator = document.getElementById("buzzer-indicator");
    const icon = document.getElementById("buzzer-icon");

    const buttons = document.querySelectorAll(
        ".buzzer-button-group button"
    );

    buttons.forEach(button => button.disabled = true);

    responseText.textContent = "Sending alarm command...";

    try {
        const response = await fetch(`/buzzer/${action}`, {
            method: "POST"
        });

        const data = await response.json();

        if (response.ok && data.success) {
            if (action === "on") {
                indicator.classList.add("active");
                status.textContent = "Status: ALARM ACTIVE";
                status.style.color = "#f87171";
                icon.textContent = "🔊";
            } else {
                indicator.classList.remove("active");
                status.textContent = "Status: OFF";
                status.style.color = "";
                icon.textContent = "🔇";
            }

            responseText.textContent =
                `${response.status} OK - ${data.response}`;

        } else {
            status.textContent = "Status: Unknown";
            status.style.color = "";
            indicator.classList.remove("active");
            icon.textContent = "?";

            responseText.textContent =
                `Error ${response.status}: ${
                    data.error || data.response
                }`;
        }

    } catch (error) {
        status.textContent = "Status: Unknown";
        status.style.color = "";
        indicator.classList.remove("active");
        icon.textContent = "?";

        responseText.textContent =
            "Communication error: " + error.message;

    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}


function updateCharacterCount() {
    const message = document.getElementById("lcd-message").value;

    document.getElementById("character-count").textContent =
        `${message.length}/32 characters`;
}


function updateLCDDisplay(message) {
    document.getElementById("lcd-line1").textContent =
        message.substring(0, 16);

    document.getElementById("lcd-line2").textContent =
        message.substring(16, 32);
}


async function lcdRequest(endpoint, message = null) {
    const responseText = document.getElementById("response");
    const status = document.getElementById("lcd-status");

    const buttons = document.querySelectorAll(
        ".lcd-button-group button"
    );

    buttons.forEach(button => button.disabled = true);
    responseText.textContent = "Sending LCD command...";

    const options = {
        method: "POST"
    };

    if (message !== null) {
        options.headers = {
            "Content-Type": "application/json"
        };

        options.body = JSON.stringify({
            message: message
        });
    }

    try {
        const response = await fetch(endpoint, options);
        const data = await response.json();

        if (response.ok && data.success) {
            updateLCDDisplay(message || "");

            status.textContent = message === null
                ? "Status: Cleared"
                : "Status: Message displayed";

            responseText.textContent =
                `${response.status} OK - ${data.response}`;

        } else {
            if (response.status !== 400) {
                status.textContent = "Status: Unknown";
            }

            responseText.textContent =
                `Error ${response.status}: ${
                    data.error || data.response
                }`;
        }

    } catch (error) {
        status.textContent = "Status: Unknown";

        responseText.textContent =
            "Communication error: " + error.message;

    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}


function sendLCDMessage() {
    const message = document.getElementById("lcd-message")
        .value.trim();

    if (!message) {
        document.getElementById("response").textContent =
            "Please enter a message.";

        return;
    }

    lcdRequest("/lcd/message", message);
}


function clearLCD() {
    lcdRequest("/lcd/clear");
}
