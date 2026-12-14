/**
 * Structured logger for Milan.
 * Every entry has the same shape so logs can be searched and, later, shipped to a backend.
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

export type LogContext = Readonly<Record<string, string | number | boolean | null | undefined>>

export interface LogEntry {
  readonly timestamp: string
  readonly level: LogLevel
  readonly event: string
  readonly context: LogContext
}

type LogSink = (entry: LogEntry) => void

const consoleSink: LogSink = (entry) => {
  const line = JSON.stringify(entry)
  if (entry.level === 'error') console.error(line)
  else if (entry.level === 'warn') console.warn(line)
  else if (entry.level === 'debug') console.debug(line)
  else console.info(line)
}

let activeSink: LogSink = consoleSink

export function createLogEntry(level: LogLevel, event: string, context: LogContext = {}): LogEntry {
  return { timestamp: new Date().toISOString(), level, event, context }
}

function write(level: LogLevel, event: string, context?: LogContext): void {
  activeSink(createLogEntry(level, event, context))
}

export const logger = {
  debug: (event: string, context?: LogContext) => write('debug', event, context),
  info: (event: string, context?: LogContext) => write('info', event, context),
  warn: (event: string, context?: LogContext) => write('warn', event, context),
  error: (event: string, context?: LogContext) => write('error', event, context),
}

/** Test helper: route log entries somewhere else. Returns a function that restores the console sink. */
export function setLogSink(sink: LogSink): () => void {
  activeSink = sink
  return () => {
    activeSink = consoleSink
  }
}
