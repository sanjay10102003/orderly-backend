import 'winston-daily-rotate-file';
import { format, createLogger, transports } from "winston";

const transport = new transports.DailyRotateFile({
  filename: '%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '20m', // 20mb max size
  maxFiles: '7d', // Will keep 7 days of the files
  dirname: 'logs'
});

transport.on('rotate', function (oldFilename, newFilename) {
  // do something
});

/**
 * Set the log level on colsole prints based on NODE_ENV
 */
let consoleTransport: any;
if (process.env.NODE_ENV == "production" || process.env.NODE_ENV == "test") {
  consoleTransport = new transports.Console({
    level: 'error'
  })
} else {
  consoleTransport = new transports.Console({
    level: 'debug'
  })
}

const logger = createLogger({
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message, label }) => {
      return `[${timestamp}]: ${level}: ${message}`;
    })
  ),
  transports: [
    transport,
    consoleTransport
  ]
});

export default logger;