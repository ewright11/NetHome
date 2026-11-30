import serial
import time

arduino = serial.Serial("COM5", 9600, timeout=3)

time.sleep(2)

print("Connected to Arduino")
print(arduino.readline().decode().strip())


def send_command(command):
    arduino.write((command + "\n").encode())
    response = arduino.readline().decode().strip()
    return response


try:
    while True:
        command = input("Enter command: ").strip().upper()

        if command == "EXIT":
            break

        response = send_command(command)
        print(response)

finally:
    arduino.close()
    print("Disconnected from Arduino")
