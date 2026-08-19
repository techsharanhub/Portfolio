/**
 * Vercel Speed Insights integration for vanilla JavaScript
 * 
 * This module initializes Vercel Speed Insights to track web vitals
 * and performance metrics for the portfolio website.
 * 
 * Note: Speed Insights only tracks data in production mode.
 * For local development, data will not be sent.
 * 
 * This uses the ESM CDN to load the package dynamically since this is
 * a vanilla JS project without a bundler.
 */

(async function initSpeedInsights() {
  try {
    // Import the Speed Insights library from CDN
    const { injectSpeedInsights } = await import('https://cdn.jsdelivr.net/npm/@vercel/speed-insights@1/+esm');
    
    // Initialize Speed Insights with default configuration
    // The inject function will automatically track web vitals and performance metrics
    injectSpeedInsights({
      // Enable debug mode in development (automatically detected)
      debug: true,
      
      // Optional: Set sample rate (1 = 100% of events, 0.5 = 50%)
      // sampleRate: 1,
      
      // Optional: Add middleware to modify events before sending
      // beforeSend: (event) => {
      //   // You can modify or filter events here
      //   // Return null to cancel the event
      //   return event;
      // }
    });

    console.log('Vercel Speed Insights initialized');
  } catch (error) {
    console.error('Failed to initialize Vercel Speed Insights:', error);
  }
})();
