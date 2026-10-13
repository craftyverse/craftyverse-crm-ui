import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

// Request construction needs an absolute base URL even when fetch is mocked.
vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test')
