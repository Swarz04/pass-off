import path from 'node:path'
import { app } from 'electron'

/**
 * Configuration for file storage paths
 */
export const getStoragePath = (): string => {
  // Use app.getPath('userData') to get the user data directory
  // On Windows: C:\Users\<username>\AppData\Roaming\<appname>
  // On macOS: ~/Library/Application Support/<appname>
  // On Linux: ~/.config/<appname>
  const userDataPath = app.getPath('userData')
  return userDataPath
}

export const getVaultFilePath = (): string => {
  const storagePath = getStoragePath()
  return path.join(storagePath, 'vault.json')
}
