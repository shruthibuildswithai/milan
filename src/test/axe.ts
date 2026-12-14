import axe from 'axe-core'

/** Runs axe accessibility checks and returns readable violation summaries. */
export async function findAccessibilityViolations(container: HTMLElement): Promise<string[]> {
  const results = await axe.run(container, {
    rules: {
      // jsdom cannot compute real colours; contrast is checked against the token table instead.
      'color-contrast': { enabled: false },
    },
  })
  return results.violations.map((violation) => `${violation.id}: ${violation.help}`)
}
