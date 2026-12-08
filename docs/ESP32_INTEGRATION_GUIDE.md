# ESP32 hardware integration handoff

**Firmware is not part of this deliverable.** The separate hardware developer must provide the firmware and confirm the protocol before any physical integration test.

## Existing source behavior inspected

The supplied Smart Glove archive's sketch uses:

- `x-device-token` request header.
- `POST /api/device/gesture` with `deviceId`, one of `INDEX`, `MIDDLE`, `RING`, `LITTLE`, `THUMB`, and `pressure`.
- `POST /api/device/heartbeat` with `deviceId`.
- `POST /api/device/sensors` with `deviceId`, `heartRate`, `motion`, and `pressureReadings`.

The legacy sketch's base URL and device token are configuration placeholders. The physical hardware developer must verify the final device ID, authentication provisioning, Wi-Fi behavior, timestamps, retry strategy, and sensor units. Do not copy credentials into firmware repositories.

## Integrated server contract

1. Patient registers a device ID while signed in: `POST /api/devices/register` with `{ "deviceId": "..." }`.
2. Device uses the separately provisioned shared device secret in `x-device-token`.
3. Device sends heartbeat to `POST /api/device/heartbeat`.
4. Device sends gesture to `POST /api/device/gesture`.
5. Device sends readings to `POST /api/device/sensors`.
6. Backend stores each event/read and emits Socket.IO updates to the patient and approved caregiver/doctor/hospital-admin accounts.

The current integrated sensor endpoint prefers a normalized `readings` array. The legacy sketch's sensor object shape needs an explicit compatibility decision before hardware testing. The gesture and heartbeat endpoint paths/keys are retained, but the final device ID registration and deployment secret process must be agreed.

## Proposed gesture request

```json
{
  "deviceId": "assigned-device-id",
  "gesture": "INDEX",
  "pressure": 120,
  "deviceTimestamp": "ISO-8601 timestamp from device",
  "eventId": "unique-per-gesture-event"
}
```

The server validates the gesture against the existing source mapping and derives the message itself. `eventId` is recommended to avoid duplicate records if the device retries a request.

## Proposed sensor request

```json
{
  "deviceId": "assigned-device-id",
  "readings": [
    { "type": "heartRate", "value": 76, "unit": "bpm", "timestamp": "ISO-8601 timestamp" }
  ]
}
```

This is a proposed contract only. The example value is illustrative, not a measurement. The hardware developer must confirm which sensors are physically installed, calibration, units, sample frequency and quality flags. No sensor type should be shown as available until a real reading source is connected.

## Required handoff from hardware developer

- Firmware source and build target/board details.
- Confirmed device ID and provisioning method.
- Confirmed request schemas, data types and units.
- Wi-Fi connectivity and reconnect behavior.
- Timestamp format and clock synchronization strategy.
- Unique event ID/retry behavior.
- Sensor inventory, calibration approach and error states.
- Physical test results and sample payloads with non-clinical test labels.
- Security plan for protecting and rotating device credentials.

## Status and testing

No physical ESP32 firmware or hardware was available for this integration task. Device status remains not configured/not connected until a registered device sends authenticated requests. A server receipt timestamp is recorded independently of a device timestamp. Device status must not be inferred from frontend state.
