# 💼 IoT Technical Interview Prep Guide

Study the questions below to prepare for hardware, firmware, and IoT systems developer roles.

---

## 1. Hardware & Firmware Optimization

### Q1: What is a Watchdog Timer (WDT) and why is it crucial in embedded systems?
*   **Definition**: A WDT is a hardware timer that automatically resets the microcontroller if the main program crashes, hangs in an infinite loop, or locks up.
*   **Implementation**: The software must periodically reset (or "kick/feed") the WDT. If the code hangs, the WDT expires and resets the system to recover.

### Q2: How can you reduce power consumption on edge nodes?
1.  **Sleep Modes**: Put microcontrollers into Deep Sleep or Light Sleep.
2.  **Clock Gating**: Reduce CPU clock frequency.
3.  **Sensor Powering**: Power sensors through a GPIO pin so they can be switched off completely when not reading.
4.  **Telemetry Rates**: Collect and transmit data in batches rather than continuously.

---

## 2. Networking & Telemetry

### Q3: I2C vs. SPI: Which would you use and why?
*   **Use I2C when**: Pin availability is limited (only requires 2 pins) and you are connecting multiple sensors over short distances.
*   **Use SPI when**: High data transfer speeds are required (e.g. SD Card logging, graphics displays) and pin availability is not restricted (requires 4 pins + 1 for each added slave).

### Q4: Why is MQTT preferred over HTTP for IoT telemetry?
*   **Bandwidth Efficiency**: MQTT has a tiny 2-byte header overhead; HTTP headers are large (hundreds of bytes).
*   **Reliability**: MQTT offers QoS guarantees, Keep-Alive connection tracking, and Retained Messages.
*   **Latency**: Bi-directional, real-time message delivery over open TCP sockets (no polling required).
