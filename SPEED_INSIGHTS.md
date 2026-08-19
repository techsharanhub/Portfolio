# Vercel Speed Insights Configuration

This portfolio website now includes Vercel Speed Insights for performance monitoring and web vitals tracking.

## What was installed

- **Package**: `@vercel/speed-insights` v2.0.0
- **Implementation**: Custom ES module (`speed-insights.js`) that loads from CDN
- **Integration**: Added to `index.html` as a module script

## How it works

The Speed Insights integration automatically tracks:
- Core Web Vitals (LCP, FID, CLS, TTFB, INP)
- Performance metrics
- Real User Monitoring (RUM) data

## Important Notes

### Production Only
⚠️ **Speed Insights only tracks data in production mode.** No data is sent during local development.

### Deployment
When deployed to Vercel:
1. The script will automatically connect to your Vercel project
2. Performance data will be visible in the Vercel Dashboard under "Speed Insights"
3. No additional configuration is required

### Configuration Options

The `speed-insights.js` file includes several configuration options:

```javascript
injectSpeedInsights({
  debug: true,           // Enable debug mode (auto-detected in dev)
  sampleRate: 1,         // Track 100% of events (0.5 = 50%)
  beforeSend: (event) => {
    // Modify or filter events before sending
    return event;
  }
});
```

## Enabling in Vercel Dashboard

To see data in your Vercel dashboard:

1. Go to your Vercel project
2. Navigate to the "Speed Insights" tab
3. Enable Speed Insights for your project
4. Deploy your site

Data will start appearing after the next deployment and user visits.

## Local Development

To test the site locally:

```bash
npm run dev
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

Note: Speed Insights data will not be sent in local development mode.

## Resources

- [Vercel Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Speed Insights Quickstart](https://vercel.com/docs/speed-insights/quickstart)
- [Speed Insights Configuration](https://vercel.com/docs/speed-insights/package)
- [@vercel/speed-insights on npm](https://www.npmjs.com/package/@vercel/speed-insights)
