/**
 * IPC Channel names - shared between main and renderer
 * Update here when adding new IPC channels
 */

export const IPC_CHANNEL_NAMES = {
  // Vault CRUD operations
  VAULT_GET: 'vault:get',
  VAULT_SAVE: 'vault:save',
  VAULT_CREATE_CREDENTIAL: 'vault:create-credential',
  VAULT_DELETE_CREDENTIAL: 'vault:delete-credential',
  VAULT_UPDATE_CREDENTIAL: 'vault:update-credential',
} as const

export type IpcChannelName = typeof IPC_CHANNEL_NAMES[keyof typeof IPC_CHANNEL_NAMES]
