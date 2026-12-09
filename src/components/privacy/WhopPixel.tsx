import { useEffect } from 'react';
import { canTrack, onConsentChange, readChoice } from '@/lib/consent';
import snippet from '@/lib/tracking/whop-snippet.html?raw';

type WhopWindow = Window & { whop?: { track: (...args: unknown[]) => void } };

export function WhopPixel() {
  useEffect(() => {
    let disposed = false;
    let revision = 0;

    async function update() {
      const current = ++revision;
      const allowed = await canTrack('advertising');
      if (disposed || current !== revision) return;
      const browser = window as WhopWindow;
      const installed = document.getElementById('youtumundial-whop-pixel');
      if (!allowed) {
        if (installed) {
          // Whop documents no SDK shutdown method. End its timers/listeners by
          // replacing the page after the refusal is saved, including in other tabs.
          if (browser.whop) browser.whop.track = () => {};
          installed.remove();
          window.location.reload();
        }
        return;
      }

      if (!installed) {
        // The SDK also sends leave events on unload. Block those immediately on
        // withdrawal, before the reload tears down its timers and listeners.
        const originalFetch = window.fetch.bind(window);
        const originalBeacon = navigator.sendBeacon.bind(navigator);
        const permitted = () => readChoice('advertising') !== 'denied';
        const isWhop = (url: string) => {
          try { return new URL(url, window.location.href).hostname === 't.whop.tw'; }
          catch { return false; }
        };
        window.fetch = (input, init) => {
          const url = input instanceof Request ? input.url : String(input);
          if (isWhop(url) && !permitted()) return Promise.resolve(new Response(null, { status: 204 }));
          return originalFetch(input, init);
        };
        navigator.sendBeacon = (url, data) => {
          if (isWhop(String(url)) && !permitted()) return false;
          return originalBeacon(url, data);
        };
        const element = document.createElement('script');
        element.id = 'youtumundial-whop-pixel';
        // Preserve every character inside the supplied script; only the enclosing
        // tags are represented by the real HTMLScriptElement.
        element.text = snippet.trim().slice('<script>'.length, -'</script>'.length);
        document.head.appendChild(element);
        // Whop's SDK observes history navigation itself. Additional page calls
        // here would count every client-side navigation twice.
      }
    }

    void update();
    const unsubscribe = onConsentChange(() => { void update(); });
    return () => { disposed = true; unsubscribe(); };
  }, []);

  return null;
}