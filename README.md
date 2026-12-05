# NeuroOpen

**Open-source EEG reporting for clinical neurophysiology.**

NeuroOpen covers the whole path of an EEG exam inside a clinic. Reception registers the exam, the technician uploads the recording, the physician reviews the trace in the browser and writes the report, and a verifiable signed report is released. It runs on Node.js and PostgreSQL, with no other required services.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Version 0.1.0-alpha](https://img.shields.io/badge/version-0.1.0--alpha-orange.svg)
![Node.js 24+](https://img.shields.io/badge/node-%3E%3D24-339933.svg)
![AdonisJS 7](https://img.shields.io/badge/AdonisJS-7-5A45FF.svg)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-required-4169E1.svg)

![EEG viewer](public/images/gallery/viewer.png)

<sub>All patients, physicians, clinics and documents shown in the screenshots are fictitious. The EEG traces come from public, de-identified PhysioNet datasets (see [Acknowledgments](#acknowledgments)).</sub>

> [!IMPORTANT]
> NeuroOpen is in **alpha** and is decision-support software under active development. It is **not a certified medical device**. Every report must be reviewed and signed by a qualified physician. Check your local rules before using it in clinical practice; in Brazil, for example, ANVISA RDC 657/2022.

## Features

**Worklist**
- One queue for the whole clinic. Urgent exams come first, then the closest deadline (SLA).
- Physicians take exams, residents work under a supervisor, and a notification bell collects mentions, reviews and second opinions.

**Exam registration**
- Patient search or registration, with versioned LGPD consent.
- Medical order (requester, ICD-10, insurer) and a pre-exam questionnaire.
- EDF/EDF+ upload. Channels, sampling rate and duration are read from the file.

**EEG viewer**
- Reads real EDF/EDF+ files in the browser.
- Configurable montages, high-pass, low-pass and notch filters, sensitivity and page length.
- Events from EDF+ annotations, physician marks, and a hypnogram for sleep studies.
- Spectrum and side-by-side comparison with the patient's previous exam.
- Rule-based detection of spike-and-wave candidates, which the physician accepts or dismisses.
- Team comments anchored to the trace, with @mentions. Comments never enter the report.

**Reporting**
- Rich-text editor with report templates, phrase templates and voice dictation.
- Review workflow: the resident writes, the supervisor approves or returns.
- Second opinions and critical-result notifications.
- Signing stores the report together with a SHA-256 hash and a QR code. Anyone can check that code on the public `/verify` page, which never shows the clinical content.
- Every action on an exam goes to an append-only audit log, enforced by a database trigger.

**Management**
- Dashboard with volume, turnaround time and SLA compliance.
- Settings for the clinic, deadlines, users and roles, and physician profiles.

**Everywhere**
- Portuguese and English interface, light and dark themes.
- Role-based access for reception, technician, resident, physician and coordinator.

**Optional AI assistant**
- A chat page and a side panel in the viewer, powered by Google Gemini through the [AI SDK](https://ai-sdk.dev). The provider can be swapped (see [AI assistant](#ai-assistant)).
- Patient names, CPF numbers, phone numbers and e-mail addresses are removed on the server before anything reaches the model.

| Worklist | Report | Dashboard |
|---|---|---|
| ![Worklist](public/images/gallery/worklist.png) | ![Signed report](public/images/gallery/report.png) | ![Dashboard](public/images/gallery/dashboard.png) |

<sub>Demo data only. Every name, CPF, phone number and e-mail is fictitious.</sub>

## Tech stack

| Layer | Choice |
|---|---|
| Server | [AdonisJS 7](https://adonisjs.com) (TypeScript, Node.js 24) |
| Database | PostgreSQL with [Lucid ORM](https://lucid.adonisjs.com) |
| Views | Edge templates, Tailwind CSS v4 and Vite |
| Validation | VineJS |
| Editor and icons | Quill, Lucide |
| AI (optional) | AI SDK with `@ai-sdk/google` |
| Tests | Japa (unit, functional, browser) and Playwright |

Everything is JavaScript or TypeScript. There is no Redis, no queue service and no Python.

## Getting started

### Requirements

- Node.js 24 or newer
- PostgreSQL 14 or newer

### Install

```bash
git clone <repository-url> neuroopen
cd neuroopen
npm install
cp .env.example .env
node ace generate:key
```

Fill in the database credentials in `.env`, then create the databases:

```bash
createdb neuroopen
createdb neuroopen_test   # used only by the test suite
```

### Run with demo data

```bash
node ace migration:fresh --seed
npm run dev
```

Open http://localhost:3333.

The seed creates a demo clinic:
- 5 open exams with real EEG recordings;
- 30 days of history for the dashboard;
- one signed report;
- one pending resident review;
- one second opinion.

The EEG recordings come from public, de-identified [PhysioNet](https://physionet.org) datasets and are stored in [`database/samples/edf`](database/samples/edf/README.md):

| File | Dataset | Contents |
|---|---|---|
| `S001R01.edf` | EEG Motor Movement/Imagery | 1 min, 64 channels, resting with eyes open |
| `S001R02.edf` | EEG Motor Movement/Imagery | 1 min, 64 channels, resting with eyes closed |
| `S001R03.edf` | EEG Motor Movement/Imagery | 2 min, 64 channels, motor task with EDF+ annotations |
| `chb01_03.edf` | CHB-MIT Scalp EEG | 60 min, child with epilepsy, real seizure at 49:56 to 50:36 |
| `SC4001E0-PSG.edf` | Sleep-EDF Expanded | 22 h polysomnography |
| `SC4001EC-Hypnogram.edf` | Sleep-EDF Expanded | Sleep stages for the polysomnography above |

Licenses and citations are in [Acknowledgments](#acknowledgments).

Every demo account uses the password `neuroopen`:

| E-mail | Role |
|---|---|
| `helena.prado@clinicaexemplo.com.br` | Physician and coordinator |
| `ricardo.alves@clinicaexemplo.com.br` | Physician |
| `felipe.costa@clinicaexemplo.com.br` | Resident (supervised by Helena) |
| `carlos.menezes@clinicaexemplo.com.br` | EEG technician |
| `recepcao@clinicaexemplo.com.br` | Reception |
| `renata.lima@clinicaexemplo.com.br` | Inactive account (sign-in is refused) |

> [!WARNING]
> The seeder only runs in development and test environments. Never use the demo accounts or password in production.

### Start a real clinic

On an empty database, create the clinic and its first user. That user is the coordinator and adds the rest of the team in **Settings → Users and roles**.

```bash
node ace migration:run
node ace setup --clinic="Clinic name" --name="Dr. Full Name" --email="name@clinic.com"
```

The password is asked in the terminal. `--role` accepts `doctor` (default), `technician` or `reception`. Then fill in the clinic data and your CRM in **Settings** before signing the first report.

### Configuration

All settings are environment variables in `.env`. They are validated at startup in `start/env.ts`.

| Variable | Description |
|---|---|
| `APP_KEY` | Encryption key. Generate it with `node ace generate:key`. |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE` | PostgreSQL connection |
| `SESSION_DRIVER` | `cookie` (default) |
| `AI_PROVIDER` | AI provider (`google`). Optional. |
| `AI_MODEL` | Model id, `gemini-3.1-flash-lite` by default. Optional. |
| `GEMINI_API_KEY` | Turns the AI assistant on. Leave it empty to keep it off. |

Uploaded EDF files are stored in `storage/edf/<clinic>/<exam>/`. Back up this folder together with the database.

## AI assistant

The assistant is optional and lives in its own folder, [`app/assistant/`](app/assistant/README.md). To turn it on, set `GEMINI_API_KEY` (get one at [Google AI Studio](https://aistudio.google.com/apikey)) and restart the server. Without a key, both assistant screens show built-in demo answers.

Only [`providers.ts`](app/assistant/providers.ts) knows which provider is in use. Adding another one, such as OpenAI or a local model, takes one entry in that file and a change in `.env`. Routes, prompts and screens stay the same. Step-by-step instructions are in the [assistant README](app/assistant/README.md).

The assistant only suggests. Content goes into a report only when the physician inserts it and signs.

## Public API

Other clinic systems can create patients and exams, upload the EDF file, check the exam status and fetch the released report through a REST API under `/api/v1`, authenticated with Bearer tokens created in **Settings › Integrations**. Responses are JSON only; the report is not available as PDF yet. Endpoints, headers, request bodies and status codes are described on the documentation page, at `/docs#api`.

## Versioning

NeuroOpen follows [Semantic Versioning](https://semver.org/). While the version is `0.x`, anything may change between releases. Changes are listed in [CHANGELOG.md](CHANGELOG.md).

The public API has its own version in the URL. Within `/api/v1`, changes are only additive: new optional fields, new response fields or new endpoints. A breaking change gets a new prefix, such as `/api/v2`, and the previous one keeps working for a period announced in the changelog.

## Development

| Command | What it does |
|---|---|
| `npm run dev` | Start the server with hot reload |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `node ace test unit functional` | Unit and functional tests against `neuroopen_test` |
| `node ace test browser` | End-to-end tests with Playwright |
| `npm run build` | Production build |

The browser suite needs Chromium: run `npx playwright install chromium`, or point `CHROMIUM_PATH` to an existing binary. The AI tests use a mock model and never call a real provider.

### Project structure

```
neuroopen/
├─ app/
│  ├─ controllers/      pages, state API, files, session, report verification
│  ├─ services/         state persistence (maps screen state to tables)
│  ├─ abilities/        roles and permissions
│  ├─ api/public/       public REST API (tokens, rate limits, /api/v1)
│  ├─ assistant/        optional AI assistant (providers, prompt, redaction, route)
│  └─ models/, middleware/, validators/
├─ database/
│  ├─ migrations/       schema
│  ├─ seeders/          demo clinic
│  └─ samples/edf/      public EEG recordings used by the seed
├─ resources/views/     one Edge page per screen
├─ public/js/           screen logic, EDF reader, viewer tools
├─ start/               routes, environment, middleware
└─ tests/               unit, functional, browser
```

## Scope

NeuroOpen focuses on the EEG workflow inside a clinic. Billing, a patient portal and DICOM/HL7 integration are out of scope.

## Contributing

Contributions are welcome. Before opening a pull request:

1. Keep code, file names, routes, database objects and commit messages in **English**.
2. Put user-facing text in both the Portuguese and English translation dictionaries.
3. Prefer simple code. Add a comment only when it explains *why*.
4. Make sure `npm run lint`, `npm run typecheck` and `node ace test` pass.
5. Use only dependencies with permissive licenses compatible with MIT, such as MIT, Apache-2.0, BSD or ISC.

Good first contributions include translations, viewer filters and montages, and report templates.

## Security and privacy

- Passwords are hashed, sessions are cookie-based, and every request is protected by CSRF and Shield headers.
- A temporary password set by the coordinator must be changed at the first sign-in. Every user can change their password in Settings.
- Access is checked on the server for every page and every write, according to the user's role.
- The exam audit log cannot be edited or deleted, even by the application itself.
- Patient identifiers are removed before any text reaches an AI provider.

If you find a vulnerability, please report it privately to the maintainers instead of opening a public issue.

## Acknowledgments

The demo recordings in `database/samples/edf` are public, de-identified datasets from [PhysioNet](https://physionet.org), distributed under the Open Data Commons Attribution License v1.0:

- **EEG Motor Movement/Imagery:** Schalk G. et al. *BCI2000: a general-purpose brain-computer interface (BCI) system.* IEEE TBME 51(6):1034–1043, 2004.
- **CHB-MIT Scalp EEG:** Shoeb A. *Application of machine learning to epileptic seizure onset detection and treatment.* PhD thesis, MIT, 2009.
- **Sleep-EDF Expanded:** Kemp B. et al. *Analysis of a sleep-dependent neuronal feedback loop: the slow-wave microcontinuity of the EEG.* IEEE TBME 47(9):1185–1194, 2000.
- **PhysioNet:** Goldberger A. et al. *PhysioBank, PhysioToolkit, and PhysioNet.* Circulation 101(23):e215–e220, 2000.

## License

NeuroOpen is licensed under the [MIT License](LICENSE). You can use, modify and distribute it, including in commercial products, as long as the copyright and license notice is kept.
