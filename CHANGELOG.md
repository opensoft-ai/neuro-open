# Changelog

All notable changes to NeuroOpen are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/). While the version is `0.x`, anything may change between releases.

## [0.1.0-alpha] - 2026-12-05

First public release. Not yet used in a real clinic.

### Added

- Worklist with urgency and SLA ordering, exam assignment, residents under supervision and notifications.
- Exam registration with patient search, versioned LGPD consent, medical order and EDF/EDF+ upload.
- EEG viewer in the browser: montages, filters, EDF+ annotations, marks, hypnogram, spectrum, comparison with previous exams and spike-and-wave candidates.
- Reporting with templates, phrases and voice dictation, resident review, second opinions, critical results, signed reports with SHA-256 hash, QR code and public `/verify` page.
- Append-only exam audit log, enforced by a database trigger.
- Dashboard and settings for the clinic, deadlines, users, roles and physician profiles.
- Optional AI assistant (Gemini through the AI SDK) with patient identifiers removed on the server.
- Public REST API `v1` with Bearer tokens: create patients and exams, upload the EDF file, check exam status and fetch the released report as JSON. Tokens are managed in Settings › Integrations.
- Portuguese and English interface, light and dark themes, landing page and documentation.

### Known limitations

- The report is not available as PDF through the API.
- Screens still generate exam codes and record numbers in the browser, which can collide with those created through the API.
- API rate limits are kept in memory, per server process.

[0.1.0-alpha]: https://github.com/opensoft-ai/neuro-open/releases/tag/v0.1.0-alpha
