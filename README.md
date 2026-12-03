# NetHome

### A Network-Controlled Arduino Smart Home System

**Author:** Eric Wright  
**Course:** ECE:3540 — Communication Networks

## Overview

NetHome is a smart home prototype that allows users to remotely control physical devices through a web-based dashboard. The application uses a Python Flask server to receive HTTP requests over a local network and communicates with an Arduino UNO through USB serial communication.

Users can access the dashboard from a computer or smartphone connected to the same local network.

## Features

- Remote LED control
- Adjustable LED brightness from 0–100%
- Security alarm controlled through a buzzer
- Custom messages displayed on a 16×2 LCD
- Responsive web dashboard
- Device command acknowledgments and error handling
- Network traffic analysis using Wireshark

## Technologies Used

- Arduino UNO
- Python
- Flask
- PySerial
- HTML, CSS, and JavaScript
- HTTP and TCP/IP
- Wireshark

## System Architecture

```text
Client (Phone or Computer)
           |
       HTTP/TCP
           |
      Local Network
           |
      Flask Server
           |
    USB Serial (9600 baud)
           |
       Arduino UNO
       /    |    \
     LED  Buzzer  LCD
```

The client sends an HTTP request to the Flask server. The server translates the request into a serial command and sends it to the Arduino. The Arduino performs the requested action and returns an acknowledgment. Flask then sends an HTTP response to the client.

## Hardware Requirements

- Arduino UNO
- USB cable
- Breadboard
- LED
- 220Ω or 330Ω resistors
- Active buzzer compatible with the Arduino
- LCD1602 display
- 10kΩ potentiometer
- Jumper wires

### Arduino Pin Assignments

| Component | Arduino Pin |
|---|---|
| LED | 9 (PWM) |
| Buzzer | 8 |
| LCD RS | 12 |
| LCD Enable | 11 |
| LCD D4 | 5 |
| LCD D5 | 4 |
| LCD D6 | 3 |
| LCD D7 | 2 |

## Installation and Setup

### 1. Clone the repository

Download or clone the NetHome GitHub repository and open the project directory.

### 2. Create a Python virtual environment

```powershell
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```powershell
pip install -r requirements.txt
```

### 4. Upload the Arduino sketch

Open `arduino/nethome_arduino/nethome_arduino.ino` in the Arduino IDE.

Select the Arduino UNO board and the correct COM port, then upload the sketch.

Close the Arduino Serial Monitor before starting the Python server.

### 5. Configure the serial port

Identify the Arduino's COM port:

```powershell
python -m serial.tools.list_ports
```

Update the default COM port in `serial_controller.py` to match the connected Arduino.

### 6. Start the Flask server

```powershell
python app.py
```

### 7. Access the dashboard

On the server computer, open:

```text
http://127.0.0.1:5000
```

To access NetHome from another device, connect both devices to the same local network.

Find the server computer's IPv4 address using:

```powershell
ipconfig
```

Enter the following address in the remote device's browser, replacing SERVER_IP with the computer's IPv4 address:

```text
http://SERVER_IP:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Load dashboard |
| POST | /led/on | Turn on LED |
| POST | /led/off | Turn off LED |
| POST | /led/brightness | Adjust LED brightness |
| POST | /buzzer/on | Activate buzzer |
| POST | /buzzer/off | Deactivate buzzer |
| POST | /lcd/message | Display custom LCD message |
| POST | /lcd/clear | Clear LCD |

Example brightness request body:

```json
{
    "brightness": 50
}
```

Example LCD request body:

```json
{
    "message": "Hello Network!"
}
```

## Networking Concepts

NetHome demonstrates the following communication networking concepts:

- Client-server architecture
- Application-layer HTTP communication
- TCP reliable data transfer
- TCP connection establishment
- IP addressing and port numbers
- HTTP request and response messages
- JSON application-layer payloads
- Local area network communication

Wireshark was used to capture network traffic between a remote client and the Flask server. Network evidence is stored in the `evidence` directory.

## Limitations

NetHome is an educational prototype intended for use on a trusted local network. It does not implement authentication or HTTPS and should not be exposed directly to the public internet.

The dashboard displays the results of acknowledged commands but does not continuously synchronize device state between multiple clients.

The Arduino must remain connected to the computer hosting the Flask server.

## Project Documentation

- `process_log.md` — Development progress and challenges
- `evidence/` — Network captures and project screenshots
- `ai_chats/` — Relevant AI-assisted development conversations

## AI Assistance

ChatGPT was used throughout development to assist with project planning, programming guidance, debugging, networking explanations, and documentation.