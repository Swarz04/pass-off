/**
 * Global constants used across the application
 */

export const DEFAULT_CATEGORIES = ['General', 'Work', 'Personal', 'Other'] as const

export type Category = typeof DEFAULT_CATEGORIES[number]

export const VAULT_FILE_NAME = 'vault.json'

export const APP_NAME = 'Pass-off'

export const APP_VERSION = '1.0.0'
