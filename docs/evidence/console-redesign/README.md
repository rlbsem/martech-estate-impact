# Enterprise Change Assurance Console — Visual Redesign Previews

> **Evidence boundary:** These files are **newly rendered presentation previews** for the change-assurance console visual redesign (`feat/change-console-visual-redesign`). They are strictly separate from — and do not modify or replace — the preserved historical acceptance records under `docs/evidence/change-assurance/` (`run-01`, `run-02`, `run-03`, `package-manifest.json`, `preserved-original.json`, and `synthetic-v2-package.json`).

All before-and-after pairs were rendered in headless Chromium against the **exact same live verified local PostgreSQL 17.11 backend** populated by `estate_change.demo.execute()` with recorded `group_reviewer` acceptance (`reassignment` v1) and rejection (`retirement` v1) decisions. No operational outcomes or architectural facts were invented.

See [provenance.json](provenance.json) for exact baseline (`99114f5b5ddaaa32e1c40c338002feabef3cace6`) and redesigned web asset SHA-256 digests, browser version, and per-image hashes.

## Comparable Before vs After (`1440×1250`)

| View | Published Baseline (`99114f5`) | Redesigned Change Assurance Console |
|---|---|---|
| Estate impact & dependency graph (`estate`) | [before-estate-1440.png](before-estate-1440.png) | [after-estate-1440.png](after-estate-1440.png) |
| Governed change review (`changes`, replacement v2) | [before-changes-1440.png](before-changes-1440.png) | [after-changes-1440.png](after-changes-1440.png) |
| Evidence ledger & source authority (`evidence`) | [before-evidence-1440.png](before-evidence-1440.png) | [after-evidence-1440.png](after-evidence-1440.png) |

## Representative Operational & Responsive Views

- [Change review with recorded ACCEPT decision (`1440×1250`)](after-changes-accepted-1440.png)
- [Mobile estate impact (`390×1000`)](after-mobile-estate-390.png)
- [Mobile compact estate impact (`320×1000`)](after-mobile-estate-320.png)
