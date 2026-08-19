/* Vercel Web Analytics Initialization */
import { inject } from './public/vercel-analytics.js';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detect environment (production/development)
  debug: true   // Enable debug logging in development
});
