// For more information about this file see https://dove.feathersjs.com/guides/cli/logging.html
import { createLogger, format, LoggerOptions, transports, version } from 'winston'
const { combine, timestamp, label, printf, colorize } = format

const myFormat = printf(({ level, message, label, timestamp }) => {
  return `${timestamp} [${label}] ${level}: ${message}`;
})

const { LOG_LEVEL = 'info', NODE_ENV = 'production' } = process.env

let loggerOptions: LoggerOptions = {}
if (NODE_ENV === 'test') {
  loggerOptions = {
    level: 'debug',
    format: combine(
      label({ label: 'scout-backend' }),
      timestamp(),
      colorize(),
      myFormat
    ),
    transports: [
      new transports.File({ filename: `logs/test/${new Date().toISOString().substring(0, 16).replace(':', '')}.test.log` })
    ]
  }
}
else {
  loggerOptions = {
    level: LOG_LEVEL,
    format: combine(
      label({ label: 'scout-backend' }),
      timestamp(),
      colorize(),
      myFormat
    ),
    transports: [
      new transports.Console(),
      new transports.File({ filename: `logs/${NODE_ENV}/servicoutBackendError.log`, level: `error` }),
      new transports.File({ filename: `logs/${NODE_ENV}/servicoutBackend.log` })
    ]
  }
}

// Configure the Winston logger. For the complete documentation see https://github.com/winstonjs/winston
export const logger = createLogger(loggerOptions)
