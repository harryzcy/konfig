import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'konfig',
    compatibilityDate: '2025-08-03',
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
