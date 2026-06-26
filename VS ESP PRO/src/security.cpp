#include "security.h"

bool validatePIN(String pin){

    if(pin.length()!=6) return false;

    if(pin=="INR123") return true;

    return false;
}