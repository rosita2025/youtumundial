# Whop Pixel installation evidence

- Target: https://youtumundial.com, this Lovable storefront, business `biz_4xVYmlwuy6Ond7`.
- Authorized scope: exact supplied pixel bootstrap, page visits only; no additional lead, purchase, or customer matching events.
- User chose a regional consent prompt. Advertising waits for acceptance in consent regions or an unknown region, respects saved refusal and Global Privacy Control everywhere, and does not replay blocked visits.
- The vendor SDK itself sends page exits/duration, browser fingerprints, and existing advertising identifiers. These are disclosed in the privacy notice. No additional matching fields are supplied by this integration.
- Existing Meta code is unchanged; the new consent UI does not claim to control it. Lovable analytics uses the shared Consent Mode defaults and analytics purpose.
- Consent evidence is device-local: choice timestamp, notice version, purposes, recipients, and actor, retaining earlier acceptance on withdrawal. No persistent customer/outcome records are added for this page-view installation.
- Browser verification: no Whop requests before consent or after rejection; accepting advertising loaded `s.js` once; exactly one home page event and one contact page event under the requested business ID; Whop event endpoint responded HTTP 200. Whop SDK handles history navigation itself.
- Withdrawal refreshes the current page to stop the loaded SDK. Fetch and beacon gates blocked further Whop sends during teardown. Cross-tab withdrawal uses the shared storage-change subscription; no direct two-tab browser check was performed.
- Four concrete consent tests pass: Canada waits for acceptance, analytics alone does not permit advertising, refusal overrides acceptance, GPC overrides acceptance.
- Desktop 1526×897 and mobile 390×844 prompt checked; privacy policy becomes a readable nonmodal panel with bottom clearance; no mobile horizontal overflow or browser runtime errors observed.
- Build telemetry: latest checked build OK.
- Live deployment remains pending owner publication. Provider dashboard domain/recent Last event and attributed conversions are unverified; localhost HTTP 200 responses do not prove a live domain appears in Whop or that conversions are attributed.
- After publishing: visit https://youtumundial.com and accept advertising if prompted, then open https://whop.com/dashboard/biz_4xVYmlwuy6Ond7/websites and check the domain and recent Last event.