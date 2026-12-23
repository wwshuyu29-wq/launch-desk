# Launch Desk — Product Logic & Orca Marketplace Guide

## 1. Product Positioning

Launch Desk fills a whitespace in the Orca plugin ecosystem: **the last mile after AI agents finish producing deliverables**.

Rather than competing with built-in Orca Items or generic agent/to-do boards, Launch Desk models a **2D relationship (`1 Deliverable × N Channels`)** combined with a **local media review loop**.

## 2. Core Data Model (`storage:own` key: `launch_desk_v1`)

| Entity | Fields | Notes |
| :--- | :--- | :--- |
| `channels[]` | `id`, `short`, `full`, `target` | `target = 0` means ad-hoc; `1–9` means daily post target |
| `tags[]` | `string[]` | One-tap diagnostic labels editable in both Review & Manage |
| `assets[]` | `id`, `title`, `spec`, `channels[]`, `pub[]` | `channels` = target destinations, `pub` = shipped destinations |
| `dailyCounts{}` | `{ [channelId]: number }` | Cleared by **Start new day** without touching assets or setup |
| `notes{}` | `{ [assetId]: [{ time, tags[], text }] }` | Timestamped revision notes exported as structured agent briefs |
| `sparks[]` | `id`, `text`, `time`, `channelId?` | Lightweight idea/hook intake queue |

## 3. End-to-End State Logic

1. **Asset state**
   - `pending`: 0 target channels marked shipped
   - `partial`: `0 < shipped < target` (rendered as half-filled burnt-orange ring)
   - `shipped`: all valid target channels marked shipped (green check ring)
2. **Channel daily state**
   - `target > 0`: done when `dailyCounts[id] >= target`
   - `target = 0` (ad-hoc): never triggers stockout alerts; still shows available stock
3. **Stockout recommendation**
   - Picks the first asset whose `channels` includes `channel.id` and whose `pub` does **not** include `channel.id`.
4. **Universal export (zero tool lock-in)**
   - **Copy revision brief**: asset ID, title, local filename, `[MM:SS]`, tags, and change notes — pasteable into any Orca agent or chat.
   - **Copy check-in**: Markdown summary of shipped assets, partial assets, daily channel hits/gaps, queued revisions, and spark count — pasteable into Notion, Linear, Airtable, Slack, Feishu, Obsidian, or any bot.

## 4. Official Orca Marketplace Checklist (`stablyai/orca-community-plugins`)

- [x] Public GitHub repository under owner account (`wwshuyu29-wq/launch-desk`)
- [x] Repository topic `orca-plugin` added for automatic catalog discovery
- [x] Valid `orca-plugin.json` (`manifestVersion: 2`, `execution: "sandboxed-ui"`, `pluginApi: 1`, `engines.orca: ">=1.4.246"`)
- [x] Assets present: `assets/icon.png` (`256×256`) and `assets/cover.png` (`1600×1000`, `alt ≤ 160` chars)
- [x] Clean `MIT` license and bilingual-friendly `README.md`
- [x] Zero `prompt()` / `confirm()` / `alert()` calls (sandbox-safe inline sheets)
- [x] Zero network access, zero external CDNs, zero hardcoded private accounts or secrets
- [x] Passed `orca plugin validate` with zero errors
- [x] Clean committed `HEAD` + SemVer tag `v1.0.0` matching `orca-plugin.json` (`releases.lock.json` is append-only; always bump version for future changes — never move an existing tag)
- [x] Verify `orca plugin release-entry` output matches committed `HEAD`

## 5. Future Release Rule

Because Orca's community catalog locks each `<id>@<version>` permanently:

1. Bump `"version"` in `orca-plugin.json` (e.g. `1.0.1` or `1.1.0`)
2. Run `orca plugin validate . --json`
3. Commit to `main`, create matching tag `v1.x.y`, push both branch and tag
4. Verify `orca plugin release-entry . --json`
