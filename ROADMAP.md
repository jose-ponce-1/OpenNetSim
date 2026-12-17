# OpenNetSim Roadmap

This roadmap outlines the planned evolution of **OpenNetSim** from **December 2026 through June 2027**.

- **Release cadence:** one base release per month, with extra items pulled from the optional backlog whenever time permits.
- **Engineering standards:** every feature keeps the pure Kotlin/JVM `:core` engine decoupled from Android, passes the full quality gate (`detekt`, `lintDebug`, unit tests, Kover ≥ 85% line coverage, reproducible release APK), and ships with English and Spanish localization.

## Overview

| Milestone | Target Window | Target Version | Focus | Status |
|---|---|---|---|---|
| **Milestone 1** | Dec 2026 – Jan 2027 | `v1.0.5` | UX polish, Quick Settings Tile & telemetry counter reset | Planned |
| **Milestone 2** | Jan – Feb 2027 | `v1.1.0` | Per-app filtering (split tunneling) | Planned |
| **Milestone 3** | Feb – Mar 2027 | `v1.2.0` | Offline / blackhole mode, extra `:core` fidelity & JSON profile export/import | Planned |
| **Milestone 4** | Mar – Apr 2027 | `v1.3.0` | Configurable DNS, CSV telemetry export, dependency maintenance & community docs | Planned |
| **Milestone 5** | From Apr 20, 2027 | `v1.3.1` / `v1.4.0` | F-Droid resubmission (6-month public development milestone) | Planned |
| **Milestone 6** | May – Jun 2027 | `v1.5.0` | `targetSdk` 37 (Android 17) migration | Planned |

---

## Planned Milestones

### Milestone 1 — UX Polish & Quick Access (`v1.0.5`, Dec 2026 – Jan 2027)
- [ ] Persist the profile-chips swipe hint and nudge animation state in `UiPreferences` so it stops reappearing on every tab switch.
- [ ] Add an Android **Quick Settings Tile** (`TileService`) to toggle the active network simulation directly from the quick settings shade, displaying the active profile name.
- [ ] Add a **Reset counters** action on the Telemetry screen to clear session totals and the 60-second chart between QA runs without stopping the tunnel.

### Milestone 2 — Per-App Filtering / Split Tunneling (`v1.1.0`, Jan – Feb 2027)
- [ ] Support scoping traffic degradation to **All apps** (default), **Only selected apps** (`addAllowedApplication`), or **Exclude selected apps** (`addDisallowedApplication`), always excluding OpenNetSim itself.
- [ ] Discover installed apps via launcher `<queries>` intents without requesting `QUERY_ALL_PACKAGES`.
- [ ] Add a searchable Material 3 app picker and show the active filter summary in the UI and ongoing VPN notification.

### Milestone 3 — Offline Scenarios, Extra Fidelity & Shareable Profiles (`v1.2.0`, Feb – Mar 2027)
- [ ] Add an **Offline / Blackhole** mode (up to 100% packet loss and a built-in *Offline* preset) to test timeouts and reconnection while the network interface remains active.
- [ ] Expand `:core` simulation fidelity with **packet duplication** (`duplicatePercent`, `tc netem duplicate`-style) and/or **asymmetric latency** (independent upload/download delay).
- [ ] Add **JSON profile export and import** via Android's Storage Access Framework (no storage permissions required) so QA teams can share network profiles.

### Milestone 4 — Configurable DNS, Telemetry Export, Maintenance & Community (`v1.3.0`, Mar – Apr 2027)
- [ ] Make the tunnel **DNS servers configurable** (open/privacy-focused presets or custom DNS IP instead of fixed `8.8.8.8`/`1.1.1.1`).
- [ ] Add **Telemetry export** (CSV / session summary) for attaching network evidence to QA bug reports.
- [ ] Perform quarterly dependency maintenance (Compose BOM, AndroidX, Coroutines) and evaluate migrating to **detekt 2.0** once stable.
- [ ] Add community contribution support (`CONTRIBUTING.md`, GitHub issue templates) and refresh the website/Fastlane screenshots as needed.

### Milestone 5 — F-Droid Resubmission (`v1.3.1` / `v1.4.0`, from Apr 20, 2027)
- [ ] Reach the 6-month active public development milestone required by F-Droid's *Inclusion Policy → Quality Control, point 6* (repository created Oct 19, 2026).
- [ ] Audit Fastlane metadata (`en-US` / `es-ES`), changelogs, screenshots, and reproducible APK builds.
- [ ] Resubmit the Merge Request to `fdroid/fdroiddata`. *(IzzyOnDroid remains marked as optional.)*

### Milestone 6 — Android 17 Compatibility (`v1.5.0`, May – Jun 2027)
- [ ] Bump `targetSdk` from 36 to **37** and adapt to Android 17 behavior changes (`VpnService`, `specialUse` foreground service, notifications, edge-to-edge).
- [ ] Complete full emulator and physical device verification.

---

## Optional Backlog (Stretch Items)

Items pulled into a monthly cycle whenever extra time is available:

- **ADB / Intent automation for QA & CI:** opt-in (disabled by default) automation hooks to switch profiles from `adb shell` in test farms.
- **Auto-stop timer:** automatically stop the tunnel after a chosen duration so simulations are not accidentally left running.
- **Home screen widget:** quick ON/OFF control and active profile indicator.
- **Additional languages:** expand localization beyond English and Spanish and streamline community translations.
- **Additional built-in presets:** modern scenarios such as *Congested 4G* or *LEO Satellite*.

---

*Dates and target version numbers are indicative and may evolve based on feedback and testing.*
