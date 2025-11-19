// Placeholder for analytics
// In a real app, you'd initialize PostHog or Plausible here

export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).plausible) {
        (window as any).plausible(eventName, { props: properties });
    }
    console.log(`[Analytics] ${eventName}`, properties);
}
