import { useEffect, useRef, useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { needsAnswer, onConsentChange, readChoice } from '@/lib/consent';
import { recordConsent } from '@/lib/tracking/consent-evidence';

export function CookieConsent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const onPolicy = pathname === '/privacy';

  useEffect(() => {
    let disposed = false;
    const sync = async () => {
      const needed = await needsAnswer(['analytics', 'advertising']);
      if (disposed) return;
      setOpen(needed);
      setAnalytics(readChoice('analytics') === 'granted');
      setAdvertising(readChoice('advertising') === 'granted');
      setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    };
    void sync();
    const unsubscribe = onConsentChange(() => { void sync(); });
    return () => { disposed = true; unsubscribe(); };
  }, []);

  useEffect(() => {
    const content = document.getElementById('storefront-content');
    if (!content) return;
    content.inert = open && !onPolicy;
    return () => { content.inert = false; };
  }, [open, onPolicy]);

  useEffect(() => {
    if (!open || !onPolicy || !panel.current) return;
    const element = panel.current;
    const previous = document.body.style.paddingBottom;
    const resize = new ResizeObserver(() => {
      document.body.style.paddingBottom = `${element.getBoundingClientRect().height + 24}px`;
    });
    resize.observe(element);
    return () => { resize.disconnect(); document.body.style.paddingBottom = previous; };
  }, [open, onPolicy, settings]);

  function save(allowAnalytics: boolean, allowAdvertising: boolean) {
    recordConsent({
      analytics: !privacySignal && allowAnalytics ? 'granted' : 'denied',
      advertising: !privacySignal && allowAdvertising ? 'granted' : 'denied',
    });
    setOpen(false);
    setSettings(false);
  }

  const content = (
    <>
      <Dialog.Title asChild><h2 id="cookie-consent-title" className="font-sans text-lg font-semibold">Your privacy choices</h2></Dialog.Title>
      <Dialog.Description asChild><p id="cookie-consent-description" className="mt-3 text-sm leading-relaxed text-muted-foreground">
        We count visits without identifying you. If you accept analytics, we also measure clicks.
        Whop uses cookies and visit information to measure advertising performance.
        This helps us improve the site and measure our advertising.{' '}
        <Link to="/privacy" className="text-foreground underline underline-offset-4">Privacy policy</Link>
      </p></Dialog.Description>
      {settings && (
        <div className="mt-4 space-y-4 border-t border-border pt-4">
          <div className="flex items-center justify-between gap-4 text-sm"><span>Necessary</span><span className="text-muted-foreground">Always on</span></div>
          <label className="flex items-center justify-between gap-4 text-sm" htmlFor="consent-analytics">
            <span>Analytics, provided by Lovable</span>
            <Switch id="consent-analytics" checked={analytics} disabled={privacySignal} onCheckedChange={setAnalytics} />
          </label>
          <label className="flex items-center justify-between gap-4 text-sm" htmlFor="consent-advertising">
            <span>Advertising, provided by Whop</span>
            <Switch id="consent-advertising" checked={advertising} disabled={privacySignal} onCheckedChange={setAdvertising} />
          </label>
          {privacySignal && <p className="text-sm text-muted-foreground">Your browser’s privacy signal applies. Optional tracking is off.</p>}
          <Button className="w-full" onClick={() => save(analytics, advertising)}>Save preferences</Button>
        </div>
      )}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => save(false, false)}>Reject all</Button>
        <Button variant="outline" disabled={privacySignal} onClick={() => save(true, true)}>Accept all</Button>
      </div>
      {!settings && <Button variant="link" className="mt-2 w-full" onClick={() => setSettings(true)}>Cookie settings</Button>}
    </>
  );

  return (
    <>
      <div className="flex justify-center border-t border-border bg-background py-2">
        <Button variant="link" size="sm" onClick={() => {
          setAnalytics(readChoice('analytics') === 'granted');
          setAdvertising(readChoice('advertising') === 'granted');
          setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
          setSettings(true);
          setOpen(true);
        }}>Cookie settings</Button>
      </div>
      <Dialog.Root open={open} modal={!onPolicy}>
      {open && onPolicy ? (
        <div ref={panel} role="region" aria-labelledby="cookie-consent-title" className="fixed inset-x-0 bottom-0 z-50 max-h-[65dvh] overflow-y-auto border-t border-border bg-background p-5 shadow-soft">
          <div className="mx-auto max-w-lg">{content}</div>
        </div>
      ) : (
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/60" />
            <Dialog.Content aria-labelledby="cookie-consent-title" aria-describedby="cookie-consent-description" onEscapeKeyDown={(event) => event.preventDefault()} onPointerDownOutside={(event) => event.preventDefault()} onInteractOutside={(event) => event.preventDefault()} className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-border bg-background p-6 shadow-soft">
              {content}
            </Dialog.Content>
          </Dialog.Portal>
      )}
      </Dialog.Root>
    </>
  );
}