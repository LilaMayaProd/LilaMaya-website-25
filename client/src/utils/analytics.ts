// Initialize Umami analytics
export function initAnalytics() {
  const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
  const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;

  if (endpoint && websiteId) {
    const script = document.createElement('script');
    script.defer = true;
    script.src = `${endpoint}/script.js`;
    script.setAttribute('data-website-id', websiteId);
    document.head.appendChild(script);
    
    console.log('Umami analytics initialized with:', { endpoint, websiteId });
  } else {
    console.warn('Umami analytics not configured - missing environment variables');
  }
}

