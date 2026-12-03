#include <LiquidCrystal.h>

//LCD: RS, Enable, D4, D5, D6, D7
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

const int LED_PIN = 9;
const int BUZZER_PIN = 8;

void setup() {
    //initialize LED
    pinMode(LED_PIN, OUTPUT);
    digitalWrite(LED_PIN, LOW);

    //initialize buzzer
    pinMode(BUZZER_PIN, OUTPUT);
    digitalWrite(BUZZER_PIN, LOW);

    //initialize LCD
    delay(100);

    lcd.begin(16, 2);
    lcd.clear();

    lcd.setCursor(0, 0);
    lcd.print("NetHome Ready");

    lcd.setCursor(0, 1);
    lcd.print("System Online");

    //initialize serial communication
    Serial.begin(9600);
    Serial.println("NetHome Ready");
}

void loop() {
    if (Serial.available() > 0) {
        String command = Serial.readStringUntil('\n');
        command.trim();

        //LED ON
        if (command == "ON") {
            analogWrite(LED_PIN, 255);
            Serial.println("OK: LED ON");
        }

        //LED OFF
        else if (command == "OFF") {
            analogWrite(LED_PIN, 0);
            Serial.println("OK: LED OFF");
        }

        //LED brightness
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

        //buzzer ON
        else if (command == "BUZZER ON") {
            digitalWrite(BUZZER_PIN, HIGH);
            Serial.println("OK: BUZZER ON");
        }

        //buzzer OFF
        else if (command == "BUZZER OFF") {
            digitalWrite(BUZZER_PIN, LOW);
            Serial.println("OK: BUZZER OFF");
        }

        //LCD message
        else if (command.startsWith("LCD ")) {
            String message = command.substring(4);

            bool valid = message.length() <= 32;

            for (unsigned int i = 0; i < message.length(); i++) {
                char c = message.charAt(i);

                if (c < 32 || c > 126) {
                    valid = false;
                }
            }

            if (!valid) {
                Serial.println("ERROR: Invalid LCD message");
                return;
            }

            lcd.clear();

            lcd.setCursor(0, 0);
            lcd.print(message.substring(0, 16));

            if (message.length() > 16) {
                lcd.setCursor(0, 1);
                lcd.print(message.substring(16));
            }

            Serial.println("OK: LCD UPDATED");
        }

        //clear LCD
        else if (command == "LCD_CLEAR") {
            lcd.clear();
            Serial.println("OK: LCD CLEARED");
        }

        //unknown command
        else {
            Serial.println("ERROR: Unknown command");
        }
    }
}
