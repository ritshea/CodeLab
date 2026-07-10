# 🤖 Arduino Programming

Learn to program microcontrollers using the C++ based Arduino framework.

---

## 📖 Key Topics

1. **Arduino Sketch Anatomy**:
   - `setup()`: Runs once on boot for initializing pins and communication.
   - `loop()`: Runs continuously to read sensors and update outputs.
2. **GPIO Control (Digital)**:
   - `pinMode(pin, mode)`: Configures a pin as input, output, or input pullup.
   - `digitalWrite(pin, state)`: Output High or Low.
   - `digitalRead(pin)`: Check input state.
3. **Analogue Control**:
   - `analogRead(pin)`: Returns integer (usually 0-1023) mapped to voltage.
   - `analogWrite(pin, value)`: Pulse Width Modulation (PWM) duty cycles.
4. **Serial Communication**:
   - `Serial.begin(baudrate)`: Initializes UART.
   - `Serial.println(data)`: Prints details to Serial Monitor.
