// Edit this file to update the site. Each project becomes a card on the home page.

export type Status = 'wip' | 'prod' | 'research' | 'prototype' | 'done' | 'planned';

export interface Project {
  name: string;
  status: Status;
  summary: string;
  /** Short pipeline/architecture sketch shown in the card's code block. */
  sketch: string;
  /** First entry gets the colored dot. */
  stack: string[];
  /** Dot color for the primary language/platform. */
  dot: string;
}

export const contact = {
  email: 'keith@keithwarner.com',
  github: 'https://github.com/kemwa',
  linkedin: 'https://www.linkedin.com/in/keithmwarner/',
  resume: '', // e.g. '/resume.pdf' after adding the file to /public
  execProfile: 'https://keithwarner.com',
};

export const projects: Project[] = [
  {
    name: 'cos-agent',
    status: 'wip',
    summary:
      'A chief-of-staff multi-agent system. An orchestrator dispatches to independent subagents over Slack, with confirm-before-act enforced in code, not in the prompt.',
    sketch: `slack ⇄ orchestrator ⇄ [ops, admin, jobs]
guard: confirm_before_act()
first: toast/square → export → pilot.csv`,
    stack: ['Claude Agent SDK', 'Slack Socket Mode', 'mac mini'],
    dot: '#D2A8FF',
  },
  {
    name: 'bmx-tools',
    status: 'prod',
    summary:
      'Auth-gated tool portal for a bar-inventory audit business: POS file converters, an audit and billing tracker, and Dropbox automation that is create-only by design.',
    sketch: `"All levels.csv" → split()
  ├─ SALES.csv  + menu_group
  └─ MODS.csv
flow: branch → PR → preview → merge`,
    stack: ['JavaScript', 'Dropbox API', 'Netlify'],
    dot: '#F1E05A',
  },
  {
    name: 'pilot-r2-web',
    status: 'research',
    summary:
      'Reverse-engineering the SQL Server schema behind a Windows-only stocktake app to put a browser front end on it for Mac and iPad, on site.',
    sketch: `mssql → schema map → query patterns
      → web ui (ipad)
fallback: desktop app + remote login`,
    stack: ['T-SQL', 'SQL Server'],
    dot: '#E38C00',
  },
  {
    name: 'dropbox-sftp',
    status: 'prod',
    summary:
      "Serverless delivery job that picks up CSVs landing in Dropbox and pushes them to a partner's SFTP endpoint. Replaced a manual upload.",
    sketch: `dropbox/*.csv → cloud function → sftp://partner`,
    stack: ['Google Cloud Functions', 'SFTP'],
    dot: '#4285F4',
  },
  {
    name: 'crm-dedupe',
    status: 'done',
    summary:
      'Address consolidation across ~4,800 HubSpot company records, run as a resumable batch so a failure picks up exactly where it stopped.',
    sketch: `for batch in companies(offset=0):
    normalize(batch.addresses)
    merge()  # via MCP connector`,
    stack: ['HubSpot API', 'MCP'],
    dot: '#FF7A59',
  },
  {
    name: 'keg-scale',
    status: 'prototype',
    summary:
      'Portable rig for weighing full kegs during audits: aluminum mast and jack, fold-out arm, webbing straps and an inline load cell.',
    sketch: `target: ~10 lb, folds to 18 in
sense:  inline load cell
tried:  thermal, ultrasonic level`,
    stack: ['hardware', 'mechanical design'],
    dot: '#8B93A1',
  },
  {
    name: 'ok-payroll-pipeline',
    status: 'prod',
    summary:
      'Scheduled payroll integration for a multi-unit fast-casual operator: labor data comes out of the POS, gets transformed, and lands in payroll without anyone re-keying hours.',
    sketch: `pos/labor → cloud run job → transform
          → payroll import`,
    stack: ['Google Cloud Run', 'GCP'],
    dot: '#4285F4',
  },
  {
    name: 'replit-exit',
    status: 'wip',
    summary:
      'Moving three AI apps off Replit onto portable infrastructure: GitHub as the source of truth, Replit kept only as an editor that pushes to it. Each app gets a mirror before cutover.',
    sketch: `replit → github → render
db: neon pg · files: r2 · secrets: doppler
test.* mirror → dns cutover`,
    stack: ['Render', 'Neon', 'Cloudflare R2', 'Doppler'],
    dot: '#46E3B7',
  },
  {
    name: 'venue-updater',
    status: 'wip',
    summary:
      "Drop in a venue's menu and recipe PDFs; the tool parses them and diffs against the recipes already in the stocktake database. v1 is compare-only and never writes.",
    sketch: `menu.pdf → parse → recipe[]
recipe[] ⇄ mssql → diff report
writes: none (v1)`,
    stack: ['LLM parsing', 'SQL Server'],
    dot: '#D2A8FF',
  },
  {
    name: 'pos-rollout-500',
    status: 'done',
    summary:
      'Multi-state rollout of Crunchtime, Aloha and Toast across ~500 family-dining restaurants, including data migration off a legacy back-office platform and its sunset.',
    sketch: `eRestaurant → informatica → crunchtime
pos: aloha / toast
scale: ~500 sites, multi-state`,
    stack: ['Informatica', 'Crunchtime', 'Aloha', 'Toast'],
    dot: '#E38C00',
  },
  {
    name: 'wealth-ease-switch',
    status: 'wip',
    summary:
      'Keeps a dormant app at zero cost: a private on/off page, sign-in limited to company-domain emails, that wakes the app up only when it is needed.',
    sketch: `/switch → auth(domain = company)
  on  → app + db awake
  off → dormant`,
    stack: ['Render', 'Neon'],
    dot: '#46E3B7',
  },
  {
    name: 'wodify-buffer',
    status: 'prod',
    summary:
      'Personal automation: watches gym class bookings and blocks prep time around them on the calendar so nothing gets booked right up against a class.',
    sketch: `wodify booking → apps script
  → calendar: prep buffer around class`,
    stack: ['Google Apps Script', 'Google Calendar'],
    dot: '#F1E05A',
  },
  {
    name: 'price-sync',
    status: 'planned',
    summary:
      'Per-client control panel for weekly price and cost sync from invoices and POS files, including zero-cost products, plus a sync from the local SQL Server to a hosted database so tools stop depending on one laptop.',
    sketch: `client[] → toggle(weekly_sync)
invoice + pos → cost / shot / bottle price
mssql (laptop) → neon (hosted)`,
    stack: ['SQL Server', 'Neon', 'Toast', 'Square'],
    dot: '#E38C00',
  },
];

export const now: { tag: 'wip' | 'r&d' | 'ship'; text: string }[] = [
  { tag: 'wip', text: 'cos-agent: POS export subagent for Toast and Square' },
  { tag: 'wip', text: 'bmx-tools: audit tracker moving off Google Sheets' },
  { tag: 'r&d', text: 'pilot-r2-web: mapping stocktake tables' },
  { tag: 'r&d', text: 'keg-scale: arm geometry and load-cell mount' },
  { tag: 'wip', text: 'replit-exit: sparkruck mirror on render, dns cutover next' },
  { tag: 'wip', text: 'venue-updater: menu PDF parsing, compare-only v1' },
  { tag: 'r&d', text: 'price-sync: laptop SQL Server → hosted Neon' },
  { tag: 'ship', text: 'kemwa.dev: astro → github → cloudflare' },
];

export const stack: Record<string, string[]> = {
  data: ['Informatica', 'SQL Server', 'GCP', 'Cloud Run'],
  ai: ['Claude Agent SDK', 'MCP', 'LLM parsing'],
  automation: ['Zapier', 'Make', 'Power Automate'],
  pos: ['Toast', 'Square', 'Aloha', 'Crunchtime'],
  ship: ['GitHub', 'Netlify', 'Cloudflare', 'Render', 'Neon', 'Doppler'],
};
