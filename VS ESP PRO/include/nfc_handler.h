#ifndef NFC_HANDLER_H
#define NFC_HANDLER_H

#include <Arduino.h>

void initNFC();
bool waitForCard();
void writeBlock(uint8_t block, String data);
String readBlock(uint8_t block);

#endif