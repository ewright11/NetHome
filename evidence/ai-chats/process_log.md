## November 30, 2026 — Phase 1: Arduino Serial Control

**Objective:** Establish communication between a computer and an Arduino UNO to control a physical LED.

**Planned implementation:** Connect an LED and a current-limiting resistor to digital pin 9. Test the circuit using a blinking LED program before implementing serial commands.

**Design decisions:** Digital pin 9 was selected because it supports PWM, which will allow brightness control in a later phase. A text-based command protocol using ON and OFF was selected for simplicity and ease of debugging.

**AI assistance:** Used ChatGPT to plan the initial circuit, understand Arduino serial communication, and develop a basic command-response protocol.

**Testing results:** all test passed succesfully.

**Challenges encountered:** No issues so far

**What I learned:** learned how to use Arduino IDE's serial monitor

**Evidence collected:** [Add photographs and Serial Monitor screenshots.]

**Next steps:** Implement communication between Python and the Arduino using PySerial.