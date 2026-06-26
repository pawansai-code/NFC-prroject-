#include "nfc_handler.h"
#include <Wire.h>
#include <Adafruit_PN532.h>

#define SDA_PIN 21
#define SCL_PIN 22

Adafruit_PN532 nfc(SDA_PIN, SCL_PIN);

void initNFC(){

    nfc.begin();

    uint32_t versiondata = nfc.getFirmwareVersion();
    if (!versiondata){
        Serial.println("PN532 NOT FOUND");
        while(1);
    }

    nfc.SAMConfig();
    Serial.println("PN532 Ready");
}

bool waitForCard(){

    uint8_t uid[7];
    uint8_t uidLength;

    Serial.println("Tap Card...");

    if(nfc.readPassiveTargetID(PN532_MIFARE_ISO14443A, uid, &uidLength)){
        Serial.println("Card Detected");
        return true;
    }

    return false;
}

void writeBlock(uint8_t block, String data){

    uint8_t buffer[16];
    data.toCharArray((char*)buffer,16);

    nfc.mifareclassic_WriteDataBlock(block, buffer);
}

String readBlock(uint8_t block){

    uint8_t buffer[18];

    if(nfc.mifareclassic_ReadDataBlock(block, buffer)){
        String data="";
        for(int i=0;i<16;i++){
            if(buffer[i]==0x00) break;
            data+=(char)buffer[i];
        }
        return data;
    }

    return "";
}