/**
 * Core domain types for Pass-off password manager
 */

import { Category } from './constants'

export interface Credential {
  id: string
  title: string
  username: string
  password: string
  category: Category
  createdAt: string // ISO 8601
  updatedAt: string // ISO 8601
  renewalDate?: string // Optional: ISO 8601
  notes?: string
}

export interface Vault {
  credentials: Credential[]
  categories: Category[]
}

export interface IpcResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

export type CredentialInput = Omit<Credential, 'id' | 'createdAt' | 'updatedAt'>
