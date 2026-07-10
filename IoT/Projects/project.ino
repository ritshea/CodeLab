// Connect ESP32 to local Wi-Fi
#include <WiFi.h>

const char* ssid = "WORK_WIFI";
const char* pwd = "password123";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, pwd);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
  }
}