import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'konfig',
    compatibilityDate: '2026-12-08',
    entrypoint: './src/index.tsx',
    env: {
      ASSETS: bindings.assets()
    },
    observability: {
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true
      }
    }
  }
})
