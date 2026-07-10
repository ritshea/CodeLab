#include <ArduinoJson.h>

// Practice Challenge: Design a complete telemetry packet parser using MQTT protocol payloads.

void setup() {
  Serial.begin(115200);
  while (!Serial) continue;

  // Simulated MQTT JSON Telemetry Payload
  const char* mock_payload = "{\"device_id\":\"ESP32_NODE_01\",\"temp\":24.85,\"humidity\":62.40,\"relay\":1}";
  
  Serial.println("Initializing MQTT Telemetry Parser...");
  parseTelemetry(mock_payload);
}

void loop() {
  // Standalone loop
}

void parseTelemetry(const char* payload) {
  // Allocate static JSON document capacity
  StaticJsonDocument<256> doc;

  // Deserialize the JSON payload
  DeserializationError error = deserializeJson(doc, payload);

  // Check for parsing failures
  if (error) {
    Serial.print(F("Failed to parse telemetry: "));
    Serial.println(error.f_str());
    return;
  }

  // Extract keys
  const char* device_id = doc["device_id"];
  float temp = doc["temp"];
  float humidity = doc["humidity"];
  int relay = doc["relay"];

  // Log parsed data outputs
  Serial.println("\n--- MQTT Parsed Packet ---");
  Serial.print("Device ID: "); Serial.println(device_id);
  Serial.print("Temp (°C): "); Serial.println(temp);
  Serial.print("Humidity:  "); Serial.println(humidity);
  Serial.print("Relay Cmd: "); Serial.println(relay == 1 ? "HIGH (ON)" : "LOW (OFF)");
  Serial.println("--------------------------");
}
