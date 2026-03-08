import { IpcMain } from 'electron'
import { IPC_CHANNEL_NAMES } from '../../shared/ipcChannels'
import { Vault, Credential } from '../../shared/types'

/**
 * Placeholder vault service - will be real in Phase 1 (Storage Service)
 * For now, maintains vault in memory to test IPC flow
 */
let vaultData: Vault = {
  credentials: [],
  categories: ['General', 'Work', 'Personal'],
}

export function registerVaultHandlers(ipcMain: IpcMain) {
  // Get all credentials
  ipcMain.handle(IPC_CHANNEL_NAMES.VAULT_GET, async () => {
    try {
      return { success: true, data: vaultData }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  })

  // Create credential
  ipcMain.handle(
    IPC_CHANNEL_NAMES.VAULT_CREATE_CREDENTIAL,
    async (_, credential: Omit<Credential, 'id' | 'createdAt' | 'updatedAt'>) => {
      try {
        const newCredential: Credential = {
          ...credential,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        vaultData.credentials.push(newCredential)
        return { success: true, data: newCredential }
      } catch (error) {
        return { success: false, error: String(error) }
      }
    }
  )

  // Delete credential
  ipcMain.handle(
    IPC_CHANNEL_NAMES.VAULT_DELETE_CREDENTIAL,
    async (_, id: string) => {
      try {
        const index = vaultData.credentials.findIndex((c) => c.id === id)
        if (index === -1) {
          return { success: false, error: 'Credential not found' }
        }
        vaultData.credentials.splice(index, 1)
        return { success: true }
      } catch (error) {
        return { success: false, error: String(error) }
      }
    }
  )

  // Update credential
  ipcMain.handle(
    IPC_CHANNEL_NAMES.VAULT_UPDATE_CREDENTIAL,
    async (_, id: string, updates: Partial<Credential>) => {
      try {
        const credential = vaultData.credentials.find((c) => c.id === id)
        if (!credential) {
          return { success: false, error: 'Credential not found' }
        }
        const updated = {
          ...credential,
          ...updates,
          id: credential.id,
          createdAt: credential.createdAt,
          updatedAt: new Date().toISOString(),
        }
        const index = vaultData.credentials.findIndex((c) => c.id === id)
        vaultData.credentials[index] = updated
        return { success: true, data: updated }
      } catch (error) {
        return { success: false, error: String(error) }
      }
    }
  )

  // Save vault (Phase 3 will persist to disk)
  ipcMain.handle(IPC_CHANNEL_NAMES.VAULT_SAVE, async () => {
    try {
      // TODO: Implement file system persistence in Phase 3
      return { success: true }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  })
}
