import { useState, useEffect } from 'react'
import { Vault, Credential } from '../shared/types'

function App() {
  const [vault, setVault] = useState<Vault | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load vault on mount
  useEffect(() => {
    loadVault()
  }, [])

  const loadVault = async () => {
    try {
      setLoading(true)
      const response = await window.electronAPI.vault.getAll()
      if (response.success && response.data) {
        setVault(response.data)
      } else {
        setError(response.error || 'Failed to load vault')
      }
    } catch (err) {
      setError(String(err))
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Pass-off</h1>
        <p>Loading vault...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', color: 'red' }}>
        <h1>Pass-off</h1>
        <p>Error: {error}</p>
      </div>
    )
  }

  // Phase 2: Extract logic into custom hook (useVault)
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Pass-off - Password Manager</h1>
      <p>Electron + React + TypeScript + Vite</p>

      {vault && (
        <div>
          <h2>Credentials ({vault.credentials.length})</h2>
          {vault.credentials.length === 0 ? (
            <p>No credentials yet. Add one to get started.</p>
          ) : (
            <ul>
              {vault.credentials.map((cred: Credential) => (
                <li key={cred.id}>
                  <strong>{cred.title}</strong> - {cred.username} (
                  {cred.category})
                </li>
              ))}
            </ul>
          )}

          <h3>Categories</h3>
          <p>{vault.categories.join(', ')}</p>
        </div>
      )}

      <button
        onClick={loadVault}
        style={{
          padding: '8px 16px',
          marginTop: '20px',
          cursor: 'pointer',
        }}
      >
        Refresh
      </button>
    </div>
  )
}

export default App
