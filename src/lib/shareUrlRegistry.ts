type ShareUrlBuilder = () => string;

let activeBuilder: ShareUrlBuilder | null = null;

export function registerShareUrlBuilder(builder: ShareUrlBuilder): () => void {
  activeBuilder = builder;
  return () => {
    if (activeBuilder === builder) {
      activeBuilder = null;
    }
  };
}

export function getActiveShareUrl(): string {
  if (typeof window === 'undefined') return '';
  if (activeBuilder) {
    try {
      return activeBuilder();
    } catch {
      return window.location.href;
    }
  }
  return window.location.href;
}
