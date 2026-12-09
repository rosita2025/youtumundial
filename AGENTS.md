<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the user-supplied tracking bootstrap as a raw asset and execute it only after the shared advertising-consent gate permits it; this preserves exact vendor code without pre-consent transmission.
- Mount consent controls and page-view tracking in the root shell so checkout, error pages, and client-side navigation receive the same coverage; record device-local notice evidence separately from the shared consent module.
- End an already-loaded Whop SDK by reloading after advertising withdrawal because no documented shutdown API is available; do not replay blocked events or add purchase/customer matching events without a separate request.
- Let the Whop SDK observe client-side history changes itself to avoid duplicate page views; guard its fetch and beacon requests against saved advertising refusal before tearing it down.
