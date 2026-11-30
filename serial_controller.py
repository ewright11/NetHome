import serial
import time

arduino = serial.Serial("COM5", 9600, timeout=3)

time.sleep(2)

print("Connected to Arduino")

response = arduino.readline().decode().strip()

print(response)

arduino.close()