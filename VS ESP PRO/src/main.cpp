#include <Arduino.h>
#include "nfc_handler.h"
#include "enroll.h"
#include "ra_request.h"

void setup() {
    Serial.begin(115200);
    delay(2000);

    initNFC();

    Serial.println("\n=== NFC IDENTITY SYSTEM ===");
    Serial.println("1 - Enroll User");
    Serial.println("2 - RA Request");
}

void loop() {

    if(Serial.available()){

        char input = Serial.read();

        if(input=='1'){
            startEnrollment();
        }

        if(input=='2'){
            startRARequest();
        }
    }
}