const int LED_PIN = 9;
const int BUZZER_PIN = 8;

void setup() {
    pinMode(LED_PIN, OUTPUT);
    digitalWrite(LED_PIN, LOW);

    pinMode(BUZZER_PIN, OUTPUT);
    digitalWrite(BUZZER_PIN, LOW);

    Serial.begin(9600);
    Serial.println("NetHome Ready");
}

void loop() {
    if (Serial.available() > 0) {
        String command = Serial.readStringUntil('\n');
        command.trim();

        if (command == "ON") {
            analogWrite(LED_PIN, 255);
            Serial.println("OK: LED ON");
        }

        else if (command == "OFF") {
            analogWrite(LED_PIN, 0);
            Serial.println("OK: LED OFF");
        }

        else if (command.startsWith("BRIGHTNESS ")) {
            String value = command.substring(11);
            bool valid = value.length() > 0;

            for (unsigned int i = 0; i < value.length(); i++) {
                if (!isDigit(value.charAt(i))) {
                    valid = false;
                }
            }

            if (!valid || value.length() > 3) {
                Serial.println("ERROR: Invalid brightness");
                return;
            }

            int brightness = value.toInt();

            if (brightness >= 0 && brightness <= 100) {
                int pwm = (brightness * 255L + 50) / 100;

                analogWrite(LED_PIN, pwm);

                Serial.print("OK: BRIGHTNESS ");
                Serial.println(brightness);
            } else {
                Serial.println("ERROR: Invalid brightness");
            }
        }

        else if (command == "BUZZER ON") {
        digitalWrite(BUZZER_PIN, HIGH);
        Serial.println("OK: BUZZER ON");
        }

        else if (command == "BUZZER OFF") {
        digitalWrite(BUZZER_PIN, LOW);
        Serial.println("OK: BUZZER OFF");
        }

        else {
            Serial.println("ERROR: Unknown command");
        }
    }
}

