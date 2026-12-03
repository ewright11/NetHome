## November 30, 2026 — Phase 1: Arduino Serial Control

**Objective:** Establish communication between a computer and an Arduino UNO to control a physical LED.

**Planned implementation:** Connect an LED and a current-limiting resistor to digital pin 9. Test the circuit using a blinking LED program before implementing serial commands.

**Design decisions:** Digital pin 9 was selected because it supports PWM, which will allow brightness control in a later phase. A text-based command protocol using ON and OFF was selected for simplicity and ease of debugging.

**AI assistance:** Used ChatGPT to plan the initial circuit, understand Arduino serial communication, and develop a basic command-response protocol.

**Testing results:** all test passed succesfully.

**Challenges encountered:** No issues so far

**What I learned:** learned how to use Arduino IDE's serial monitor

**Next steps:** Implement communication between Python and the Arduino using PySerial.



## November 30, 2026 — Phase 2: Python Serial Communication

**Objective:** Control the Arduino using Python instead of the Arduino IDE Serial Monitor.

**Implementation:**
- Created a Python virtual environment.
- Installed PySerial.
- Identified the Arduino's serial port.
- Established communication at 9600 baud.
- Received the Arduino startup message.
- Developed a reusable send_command() function and an interactive command loop.

**Design decisions:** Used newline-delimited text commands and a request-response communication model. Implemented a serial timeout and connection cleanup.

**AI assistance:** Used ChatGPT to understand PySerial, and bidirectional serial communication.

**Testing results:** the test worked as intended

**Challenges encountered:** N/A

**What I learned:** learned how serial connection works through the arduino

**Next steps:** Create a Flask web server that translates HTTP requests into Arduino serial commands.



## December 2, 2026 — Phase 3: Flask and Arduino Integration

**Objective:** Implement a web server capable of controlling physical Arduino hardware through HTTP requests.

**Implementation:**
- Installed Flask and updated project dependencies.
- Created a local HTTP server on TCP port 5000.
- Tested HTTP routing and status codes.
- Restructured the Python serial controller into reusable functions.
- Implemented POST endpoints for LED control.
- Implemented JSON responses and communication error handling.
- Added a threading lock to prevent overlapping serial transactions.

**Networking concepts:**
- Client-server architecture
- HTTP request-response communication
- TCP transport
- IP addresses and port numbers
- Application-layer protocols
- Gateway architecture

**Design decisions:** Used POST requests for hardware control and maintained a persistent serial connection to the Arduino.

**AI assistance:** Used ChatGPT to understand Flask routing, and serial integration.

**Testing results:** all test passed 

**Challenges encountered:** N/A

**What I learned:** the stage process of connecting a flask server to get an response from the arduino

**Next steps:** Develop a graphical web interface and enable remote access over the local Wi-Fi network.



## December 2, 2026 — Phase 4: Web Interface and Remote Control

**Objective:** Develop a browser-based dashboard for controlling Arduino hardware over a local Wi-Fi network.

**Implementation:**
- Created HTML templates and static CSS and JavaScript files.
- Developed a responsive smart home dashboard.
- Used the JavaScript Fetch API to send HTTP POST requests.
- Processed JSON responses to update the interface.
- Implemented frontend communication error handling.
- Configured Flask to listen on local network interfaces.
- Identified the host computer's IPv4 address.

**Networking concepts:**
- Client-server architecture
- HTTP POST requests
- TCP communication
- IPv4 addressing
- Loopback versus local network communication
- Wireless local area networks
- Network interfaces and port numbers

**Design decisions:** Separated frontend presentation from backend hardware control. Used asynchronous HTTP requests and updated the interface based on server responses.

**AI assistance:** Used ChatGPT to understand frontend development, the Fetch API, HTTP communication, and local network configuration.

**Testing results:** all test passed

**Challenges encountered:** issues with the server connection and getting it setup to work on a mobile device 

**What I learned:** frontend development and connection trouble shooting through multiple devices over the internet

**Next steps:** Implement LED brightness control, buzzer control, and LCD messages.



## December 2, 2026 — Phase 5A: LED Brightness Control

**Objective:** Extend NetHome to support variable LED brightness through HTTP requests containing user-provided data.

**Implementation:**
- Implemented Pulse Width Modulation using Arduino digital pin 9.
- Extended the serial protocol with a parameterized BRIGHTNESS command.
- Implemented input validation on both the Flask server and Arduino.
- Created a new HTTP POST endpoint for brightness control.
- Implemented JSON request bodies.
- Added a brightness slider to the web dashboard.
- Synchronized the dashboard's brightness controls with acknowledged commands.

**Networking concepts:**
- HTTP request bodies
- HTTP headers and Content-Type
- JSON serialization and deserialization
- Application-layer protocol design
- Input validation
- HTTP 400 Bad Request responses

**Design decisions:** Used a percentage-based brightness scale from 0 to 100 and converted it into Arduino PWM values. Used an Apply Brightness button to avoid sending excessive HTTP requests while moving the slider.

**AI assistance:** Used ChatGPT to understand PWM and extend the serial protocol

**Testing results:** all passed

**Challenges encountered:** slider functionality/ getting it to work with the web interface

**What I learned:** pwm is on for pin 9

**Next steps:** Implement remote buzzer control.



## December 2, 2026 — Phase 5B: Security Alarm

**Objective:** Extend NetHome to support multiple independently controlled hardware devices.

**Implementation:**
- Connected an active buzzer to Arduino digital pin 8.
- Extended the serial protocol with BUZZER ON and BUZZER OFF commands.
- Generalized the Flask hardware control function.
- Implemented two additional HTTP POST endpoints.
- Added a security alarm card to the dashboard.
- Implemented visual feedback for alarm activation.

**Networking concepts:**
- Multiple application endpoints
- Multiple clients communicating with one server
- Concurrent HTTP requests
- Shared resource management
- Serial command synchronization

**Design decisions:** Reused the existing serial controller and HTTP error handling rather than creating separate communication systems for each device.

**AI assistance:** Used ChatGPT to understand buzzer wiring, extend the application protocol, and integrate the alarm into the existing dashboard.

**Testing results:** all passed

**Challenges encountered:** issues with wrong buzzer at first (had a passive buzzer instead of an active buzzer).  

**What I learned:** how to make an active buzzer make a sound

**Next steps:** Implement remote LCD text messages.



## December 3, 2026 — Phase 5C: LCD Message Center

**Objective:** Implement network-controlled text transmission to an Arduino LCD display.

**Implementation:**
- Connected a 16×2 LCD using four-bit communication mode.
- Implemented LCD contrast adjustment using a potentiometer.
- Extended the serial protocol to support custom text messages.
- Implemented message length and character validation.
- Added HTTP endpoints for sending and clearing messages.
- Developed a virtual LCD display within the web dashboard.
- Tested independent operation of the LED, buzzer, and LCD.

**Networking concepts:**
- Application-layer protocol design
- HTTP request bodies
- JSON serialization
- ASCII character encoding
- Message framing
- Input validation
- Multiple clients and endpoints

**Design decisions:** Limited messages to 32 printable ASCII characters to accommodate the physical LCD and prevent interference with newline-based serial command framing.

**AI assistance:** Used ChatGPT to understand LCD wiring, four-bit communication, serial protocol expansion, HTTP text transmission, and frontend integration.

**Testing results:** all passed

**Challenges encountered:** lots of issues with the LCD display and making sure there was correct wiring. 

**What I learned:** how to adjust the lcd brightness with a potentiometer and lcd control

**Next steps:** Perform Wireshark packet captures and network performance experiments.