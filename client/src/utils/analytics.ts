declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, string | number | boolean>) => void;
    };
  }
}

export function trackEvent(
  eventName: string,
  eventData?: Record<string, string | number | boolean>
) {
  try {
    window.umami?.track(eventName, eventData);
  } catch {
    // Analytics should never interrupt user interactions
  }
}
