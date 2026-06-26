#include "enroll.h"
#include "nfc_handler.h"

void startEnrollment(){

    Serial.println("\n--- ENROLLMENT ---");

    if(!waitForCard()) return;

    writeBlock(4,"USR1001");
    writeBlock(5,"INR");
    writeBlock(6,"20021111");

    writeBlock(20,"AADK1");
    writeBlock(21,"PANK1");

    writeBlock(30,"END!");

    Serial.println("Enrollment Complete");
}