// Simple logging module for the blockchain dapp

class Logger {
  constructor() {
    this.logs = [];
  }

  log(message) {
    const timestamp = new Date().toISOString();
    const logEntry = { timestamp, message };
    this.logs.push(logEntry);
    console.log(`[${timestamp}] ${message}`);
    return logEntry;
  }

  getLogs() {
    return this.logs;
  }
}

module.exports = Logger;