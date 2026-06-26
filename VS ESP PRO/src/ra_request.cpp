#include "ra_request.h"
#include "nfc_handler.h"
#include "security.h"

void startRARequest(){

    Serial.println("\n--- RA REQUEST ---");
    Serial.println("1-Aadhaar 2-PAN");

    while(!Serial.available());
    char req = Serial.read();

    if(!waitForCard()) return;

    Serial.println("Enter PIN:");

    while(!Serial.available());
    String pin = Serial.readStringUntil('\n');

    if(!validatePIN(pin)){
        Serial.println("Invalid PIN");
        return;
    }

    if(req=='1') Serial.println(readBlock(20));
    if(req=='2') Serial.println(readBlock(21));

    Serial.println("Data Shared");
}