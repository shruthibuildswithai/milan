import { afterEach, describe, expect, it } from 'vitest'
import { createLogEntry, logger, setLogSink, type LogEntry } from './logger'

describe('logger', () => {
  let restoreSink: (() => void) | undefined

  afterEach(() => restoreSink?.())

  it('creates entries with a consistent structured shape', () => {
    const entry = createLogEntry('info', 'test.event', { itemCount: 3 })
    expect(entry.level).toBe('info')
    expect(entry.event).toBe('test.event')
    expect(entry.context).toEqual({ itemCount: 3 })
    expect(() => new Date(entry.timestamp).toISOString()).not.toThrow()
  })

  it('sends entries to the active sink', () => {
    const captured: LogEntry[] = []
    restoreSink = setLogSink((entry) => captured.push(entry))
    logger.error('upload.failed', { reason: 'timeout' })
    expect(captured).toHaveLength(1)
    expect(captured[0]).toMatchObject({ level: 'error', event: 'upload.failed', context: { reason: 'timeout' } })
  })
})
