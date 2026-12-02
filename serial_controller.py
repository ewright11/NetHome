import serial
import time
import threading

arduino = None
serial_lock = threading.Lock()


def connect(port="COM5"):
    global arduino

    arduino = serial.Serial(port, 9600, timeout=3)

    time.sleep(2)

    print("Connected to Arduino")
    print(arduino.readline().decode().strip())


def send_command(command):
    with serial_lock:
        if arduino is None or not arduino.is_open:
            raise ConnectionError("Arduino is not connected")

        arduino.write((command + "\n").encode())

        response = arduino.readline().decode().strip()

        if not response:
            raise TimeoutError("Arduino did not respond")

        return response


def disconnect():
    if arduino is not None and arduino.is_open:
        arduino.close()
        print("Disconnected from Arduino")


if __name__ == "__main__":
    connect()

    try:
        while True:
            command = input("Enter command: ").strip().upper()

            if command == "EXIT":
                break

            print(send_command(command))

    finally:
        disconnect()

