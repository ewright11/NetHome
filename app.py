from flask import Flask, jsonify, render_template, request
import serial
import serial_controller

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


def control_device(command):
    try:
        response = serial_controller.send_command(command)

        if response.startswith("OK:"):
            return jsonify({
                "success": True,
                "response": response
            }), 200

        return jsonify({
            "success": False,
            "response": response
        }), 502

    except TimeoutError as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 504

    except (ConnectionError, serial.SerialException) as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 503


@app.route("/led/on", methods=["POST"])
def led_on():
    return control_device("ON")


@app.route("/led/off", methods=["POST"])
def led_off():
    return control_device("OFF")


@app.route("/led/brightness", methods=["POST"])
def led_brightness():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "JSON body required"
        }), 400

    brightness = data.get("brightness")

    if type(brightness) is not int or not 0 <= brightness <= 100:
        return jsonify({
            "success": False,
            "error": "Brightness must be an integer from 0 to 100"
        }), 400

    return control_device(f"BRIGHTNESS {brightness}")

@app.route("/buzzer/on", methods=["POST"])
def buzzer_on():
    return control_device("BUZZER ON")


@app.route("/buzzer/off", methods=["POST"])
def buzzer_off():
    return control_device("BUZZER OFF")


@app.route("/lcd/message", methods=["POST"])
def lcd_message():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "JSON body required"
        }), 400

    message = data.get("message")

    if not isinstance(message, str):
        return jsonify({
            "success": False,
            "error": "Message must be text"
        }), 400

    message = message.strip()

    if not 1 <= len(message) <= 32:
        return jsonify({
            "success": False,
            "error": "Message must contain 1 to 32 characters"
        }), 400

    if not all(32 <= ord(c) <= 126 for c in message):
        return jsonify({
            "success": False,
            "error": "Only printable ASCII characters are supported"
        }), 400

    return control_device(f"LCD {message}")


@app.route("/lcd/clear", methods=["POST"])
def lcd_clear():
    return control_device("LCD_CLEAR")


if __name__ == "__main__":
    serial_controller.connect()

    try:
        app.run(host="0.0.0.0", port=5000, debug=False)

    finally:
        serial_controller.disconnect()
