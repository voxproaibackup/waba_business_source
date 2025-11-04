#!/usr/bin/env node --max-old-space-size=512
// Ensure Web Crypto API is available on Node versions that expose it under crypto.webcrypto
try {
  // Use node:crypto to get the webcrypto implementation
  import('node:crypto').then((nodeCrypto) => {
    const { webcrypto } = nodeCrypto
    // Try to use node's webcrypto if available and ensure getRandomValues exists.
    if (webcrypto && typeof webcrypto.getRandomValues === 'function') {
      globalThis.crypto = webcrypto
    } else {
      // Fallback: provide a minimal crypto with getRandomValues
      globalThis.crypto = {
        getRandomValues: (arr) => nodeCrypto.randomFillSync(arr)
      }
    }
    // Start vite
    import('../node_modules/vite/bin/vite.js')
  })
} catch (e) {
  // fallback: require for older environments
  try {
    const { webcrypto } = require('crypto')
    if (typeof globalThis.crypto === 'undefined') {
      globalThis.crypto = webcrypto
    }
    require('../node_modules/vite/bin/vite.js')
  } catch (err) {
    console.error('Failed to initialize webcrypto:', err)
    process.exit(1)
  }
}
