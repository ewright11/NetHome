from flask import Flask, jsonify, render_template
import serial
import serial_controller

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


def control_led(command):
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
    return control_led("ON")


@app.route("/led/off", methods=["POST"])
def led_off():
    return control_led("OFF")


if __name__ == "__main__":
    serial_controller.connect()

    try:
        app.run(host="0.0.0.0", port=5000, debug=False)

    finally:
        serial_controller.disconnect()
