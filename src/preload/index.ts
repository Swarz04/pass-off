import { contextBridge, ipcRenderer } from 'electron'
import { IPC_CHANNEL_NAMES } from '../shared/ipcChannels'
import { Vault, Credential, IpcResponse, CredentialInput } from '../shared/types'

/**
 * Expose a secure, type-safe API to the renderer process
 */
const electronAPI = {
  vault: {
    // Get all credentials
    getAll: async (): Promise<IpcResponse<Vault>> => {
      return ipcRenderer.invoke(IPC_CHANNEL_NAMES.VAULT_GET)
    },

    // Create a new credential
    create: async (
      credential: CredentialInput
    ): Promise<IpcResponse<Credential>> => {
      return ipcRenderer.invoke(
        IPC_CHANNEL_NAMES.VAULT_CREATE_CREDENTIAL,
        credential
      )
    },

    // Delete a credential by ID
    delete: async (id: string): Promise<IpcResponse<void>> => {
      return ipcRenderer.invoke(
        IPC_CHANNEL_NAMES.VAULT_DELETE_CREDENTIAL,
        id
      )
    },

    // Update a credential
    update: async (
      id: string,
      updates: Partial<Credential>
    ): Promise<IpcResponse<Credential>> => {
      return ipcRenderer.invoke(
        IPC_CHANNEL_NAMES.VAULT_UPDATE_CREDENTIAL,
        id,
        updates
      )
    },

    // Save vault to storage
    save: async (): Promise<IpcResponse<void>> => {
      return ipcRenderer.invoke(IPC_CHANNEL_NAMES.VAULT_SAVE)
    },
  },
}

// Expose electronAPI to renderer
contextBridge.exposeInMainWorld('electronAPI', electronAPI)

// Type declaration for window object
declare global {
  interface Window {
    electronAPI: typeof electronAPI
  }
}

export type ElectronAPI = typeof electronAPI
