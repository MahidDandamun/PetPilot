export const BLE_CONSTANTS = {
  // Device filter prefix
  DEVICE_NAME_PREFIX: 'PetPilot', // e.g., PetPilot Feeder 1234
  
  // Standard Battery Service (example)
  BATTERY_SERVICE_UUID: '180F',
  BATTERY_LEVEL_CHAR_UUID: '2A19',
  
  // Custom PetPilot Service 
  // Replace these with actual UUIDs provided by firmware later
  PETPILOT_SERVICE_UUID: '8a228fb8-9cf1-45ce-8c76-2d3b236168e3',
  STATUS_CHAR_UUID: 'cd28492c-fdb8-466a-b223-93d183818e32',
  COMMAND_CHAR_UUID: 'e01fe06e-812d-4581-9f79-e58fcca042b3',
  
  // Commands
  CMD_FEED_NOW: 'FEED_NOW',
  CMD_CALIBRATE: 'CALIBRATE',
};
