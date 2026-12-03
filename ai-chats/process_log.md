# NetHome — Project Process Log

**Student:** Eric Wright  
**Course:** ECE:3540 — Communication Networks  
**Project:** NetHome: A Network-Controlled Arduino Smart Home System  
**Team Size:** 1

---

## Entry 1 — Project Selection and Planning

**Date:** November 30, 2026

**Objective:** Select a networking project that demonstrates concepts covered throughout the course.

**Progress:**

- Considered several possible networking applications.
- Selected a network-controlled Arduino smart home system.
- Identified the hardware and software requirements.
- Planned a client-server architecture using Python, Flask, and Arduino.
- Established the initial project structure and GitHub repository.
- Prepared the project proposal.

**Decisions and Challenges:**

I wanted to create a project that demonstrated networking concepts through something physical rather than relying entirely on a simulation. I decided to use an Arduino UNO because I already had the necessary hardware.

**What I Learned:**

A networked application can act as an intermediary between a remote client and physical hardware.

**AI Assistance:** Used ChatGPT to brainstorm project ideas, establish the project scope, and organize the development process.

---

## Entry 2 — Arduino Hardware and LED Control

**Date:** November 30, 2026

**Objective:** Establish basic control of a physical device using the Arduino.

**Progress:**

- Connected an LED and resistor to the Arduino.
- Used digital pin 9 to control the LED.
- Tested the circuit using a basic Arduino sketch.
- Implemented serial commands to turn the LED on and off.
- Added acknowledgment messages for successful commands.

**Testing:**

Successfully tested the `ON` and `OFF` commands through the Arduino Serial Monitor.

**What I Learned:**

Serial communication allows an external program to send instructions to a microcontroller and receive confirmation that those instructions were processed.

**AI Assistance:** Used ChatGPT for wiring guidance, Arduino programming, and testing procedures.

---

## Entry 3 — Python Serial Communication

**Date:** November 30, 2026

**Objective:** Establish communication between a Python program and the Arduino.

**Progress:**

- Created a Python virtual environment.
- Installed PySerial.
- Identified the Arduino's COM port.
- Created `serial_controller.py`.
- Implemented functions for connecting, sending commands, receiving responses, and disconnecting.
- Established communication at 9600 baud.

**Challenges:**

The Python application needed to use the correct COM port. The Arduino Serial Monitor also needed to be closed before Python could access the serial connection.

**Testing:**

Successfully sent LED commands from Python and received acknowledgment messages from the Arduino.

**What I Learned:**

Two-way communication requires both a method for transmitting commands and a mechanism for receiving responses. USB serial communication is separate from the TCP/IP communication used by the web application.

**AI Assistance:** Used ChatGPT to understand PySerial, establish the connection, and implement serial communication.

---

## Entry 4 — Flask Server and HTTP Communication

**Date:** December 2, 2026

**Objective:** Allow clients to control the Arduino through HTTP requests.

**Progress:**

- Installed Flask.
- Created the main `app.py` application.
- Implemented HTTP endpoints for LED control.
- Connected Flask endpoints to the Python serial controller.
- Added JSON responses and error handling.
- Tested the application through localhost.

**Testing:**

Successfully sent HTTP POST requests to the Flask server and observed the corresponding physical LED actions.

**What I Learned:**

The Flask server receives application-layer HTTP requests and translates them into commands that the Arduino can understand. The server then returns an HTTP response indicating whether the command was successful.

**Networking Concepts:**

- Client-server architecture
- HTTP request and response messages
- Application-layer protocols
- TCP transport
- Port numbers

**AI Assistance:** Used ChatGPT for Flask implementation guidance, API design, and explanations of HTTP communication.

---

## Entry 5 — Web Dashboard and Remote Access

**Date:** December 2, 2026

**Objective:** Create a user interface that can control the Arduino from another device on the local network.

**Progress:**

- Created an HTML dashboard.
- Added CSS styling.
- Implemented JavaScript functions for sending HTTP requests.
- Configured Flask to listen on available network interfaces.
- Identified the server computer's IPv4 address.
- Accessed the dashboard from a smartphone connected to the same network.

**Testing:**

Successfully controlled the Arduino LED remotely using a smartphone.

**What I Learned:**

A server bound only to localhost cannot normally be accessed from another device. Binding Flask to available network interfaces allows remote clients to communicate with the server using its local IP address and port number.

**Networking Concepts:**

- IP addressing
- Local area networks
- Client-server communication
- TCP sockets
- HTTP

**AI Assistance:** Used ChatGPT to develop the dashboard and configure remote network access.

---

## Entry 6 — LED Brightness Control

**Date:** December 2, 2026

**Objective:** Expand the application to support more complex device commands.

**Progress:**

- Implemented pulse-width modulation on Arduino pin 9.
- Added brightness values ranging from 0 to 100 percent.
- Created an HTTP endpoint that accepts a JSON brightness value.
- Added input validation.
- Implemented a brightness slider on the dashboard.

**Challenges:**

The brightness interface initially had display and styling issues. I reviewed the HTML and CSS and refreshed the browser to ensure the updated files were loaded.

**Testing:**

Successfully adjusted the physical LED brightness through the web dashboard.

**What I Learned:**

HTTP requests can contain structured application data rather than simply triggering an action. JSON provides a convenient format for transmitting values between the client and server.

**AI Assistance:** Used ChatGPT for PWM calculations, JSON request handling, and frontend troubleshooting.

---

## Entry 7 — Security Alarm Integration

**Date:** December 3, 2026

**Objective:** Add a second independently controlled device to the smart home system.

**Progress:**

- Connected a buzzer to Arduino pin 8.
- Implemented serial commands for activating and deactivating the buzzer.
- Created corresponding HTTP endpoints.
- Added security alarm controls to the dashboard.
- Implemented visual feedback indicating whether the alarm was active.

**Testing:**

Successfully activated and deactivated the buzzer through the web interface.

**What I Learned:**

A single server can expose multiple application endpoints that control different resources. The same networking architecture can be extended to support additional devices without fundamentally changing the communication process.

**AI Assistance:** Used ChatGPT for hardware integration, endpoint implementation, and dashboard styling.

---

## Entry 8 — LCD Integration and Troubleshooting

**Date:** December 3, 2026

**Objective:** Allow users to transmit custom text messages from the web dashboard to a physical LCD.

**Progress:**

- Connected a 16×2 LCD to the Arduino.
- Connected a potentiometer to adjust display contrast.
- Used the LiquidCrystal library.
- Implemented commands for displaying and clearing messages.
- Added support for messages containing up to 32 characters.
- Integrated the LCD controls with Flask and the dashboard.

**Challenges:**

The LCD initially displayed solid blocks instead of readable text. To isolate the problem, I tested the LCD independently using a simplified Arduino sketch. The test successfully displayed text after adding a short initialization delay, clearing the display, and explicitly positioning the cursor.

After integrating the LCD into the main NetHome sketch, the serial commands did not work correctly. Reviewing the code revealed that `Serial.begin(9600)` was missing from the setup function.

**Solution:**

- Verified LCD functionality using an independent test sketch.
- Restored the working LCD initialization sequence.
- Added the missing serial initialization.
- Retested the LED, buzzer, brightness, and LCD commands.

**What I Learned:**

Testing individual components separately makes debugging easier. I also learned that correct hardware initialization is necessary before higher-level application commands can be processed.

**AI Assistance:** Used ChatGPT to troubleshoot the LCD, review the Arduino code, and identify the missing serial initialization.

---

## Entry 9 — Wireshark Network Analysis

**Date:** December 3, 2026

**Objective:** Collect real network evidence demonstrating communication between the NetHome client and server.

**Progress:**

- Opened Wireshark on the server computer.
- Captured network traffic while controlling NetHome remotely.
- Filtered TCP traffic associated with port 5000.
- Generated HTTP traffic by interacting with the dashboard.
- Collected network evidence for the final report and presentation.

**Networking Concepts:**

- HTTP application-layer communication
- TCP transport-layer communication
- Source and destination IP addresses
- Source and destination port numbers
- HTTP requests and responses
- Client-server architecture

**What I Learned:**

Wireshark makes it possible to observe the actual network communication generated by a web application. User interactions with the dashboard result in HTTP messages transported using TCP.

**AI Assistance:** Used ChatGPT to understand Wireshark filters and identify relevant network traffic.

---

## Entry 10 — Final Testing and Documentation

**Date:** December 3, 2026

**Objective:** Verify the completed application and prepare the project for submission.

**Progress:**

- Completed final hardware and software testing.
- Verified remote access to the dashboard.
- Tested LED control, brightness adjustment, buzzer control, and LCD messaging.
- Updated the README with installation instructions and project information.
- Updated Python dependencies.
- Organized project files and network evidence.
- Updated the GitHub repository.

**Project Limitations:**

- NetHome requires the Arduino to remain connected to the server computer.
- The application does not implement authentication or HTTPS.
- The application is intended for a trusted local network.
- Device state is not continuously synchronized between multiple clients.

**What I Learned:**

This project demonstrated how networking protocols, web applications, and physical hardware can work together to create a functioning network-controlled system.

**AI Assistance:** Used ChatGPT to review the final testing procedures.

---

## Overall Project Reflection

NetHome allowed me to apply communication networking concepts to a practical application. Rather than studying HTTP and TCP only through theoretical examples, I created a system in which network messages directly controlled physical devices.

The project also improved my understanding of client-server architecture, IP addressing, port numbers, application-layer protocols, serial communication, and network packet analysis.

One of the most valuable aspects of the project was troubleshooting the different layers of the system. Problems could originate from hardware wiring, Arduino code, Python communication, the Flask server, or the web interface. Testing each component independently helped identify and resolve these problems.

The final application demonstrates how a smartphone or computer can communicate with a server over a local network and remotely control an Arduino-based smart home prototype.