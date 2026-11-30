const int LED_PIN = 9;

void setup() {
    pinMode(LED_PIN, OUTPUT);
    digitalWrite(LED_PIN, LOW);

    Serial.begin(9600);
    Serial.println("NetHome Ready");
}

void loop() {
    if (Serial.available() > 0) {
        String command = Serial.readStringUntil('\n');
        command.trim();

        if (command == "ON") {
            digitalWrite(LED_PIN, HIGH);
            Serial.println("OK: LED ON");
        }
        else if (command == "OFF") {
            digitalWrite(LED_PIN, LOW);
            Serial.println("OK: LED OFF");
        }
        else {
            Serial.println("ERROR: Unknown command");
        }
    }
}
