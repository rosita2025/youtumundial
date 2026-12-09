import { saveChoices, type Choice, type Purpose } from '@/lib/consent';

export const CONSENT_NOTICE_VERSION = 'youtumundial-whop-2026-12-09';

// Keep the notice and choices with their timestamps, including earlier acceptance
// when a visitor withdraws. These are device-local records, not customer matching.
export function recordConsent(choices: Record<Purpose, Choice>) {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem('youtumundial_consent_evidence') ?? '[]');
    const history = Array.isArray(raw) ? raw : [];
    history.push({
      at: new Date().toISOString(),
      notice: CONSENT_NOTICE_VERSION,
      purposes: choices,
      recipients: { analytics: 'Lovable', advertising: 'Whop' },
      actor: 'visitor',
    });
    localStorage.setItem('youtumundial_consent_evidence', JSON.stringify(history));
  } catch {
    // The shared consent module still keeps the answer in memory if storage is blocked.
  }
  saveChoices(choices);
}