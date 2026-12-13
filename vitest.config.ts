import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Run in the user's timezone so local-date-key tests exercise the IST offset
    env: { TZ: 'Asia/Kolkata' },
  },
})
