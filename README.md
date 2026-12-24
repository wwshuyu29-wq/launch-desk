<div align="center">

<img src="./assets/icon.png" width="88" alt="Launch Desk icon" />

# Launch Desk

**The last-mile deliverable review and multi-channel launch desk for Orca.**

Review AI-generated videos & visuals locally, pin timestamped diagnostic edits, track distribution across every channel, and spot what still needs shipping today — with **zero uploads, zero network access, and zero vendor lock-in**.

![Launch Desk cover](./assets/cover.png)

</div>

---

## Why Launch Desk?

Orca's built-in Items and community to-do boards are great at **getting work done**.  
They leave one huge gap open **after your agents finish a deliverable**:

| Need | Flat to-do / Items | Launch Desk |
| :--- | :--- | :--- |
| One asset shipped to many channels | Single done/open status | **2D Asset × Channel matrix** (shows partial progress cleanly) |
| Review local `.mp4` / images | Text only | **1x–2x local player**, timestamp pinning, clickable seek |
| Send actionable edits to agents | Re-type from scratch | **One-tap diagnostic tags** + structured Markdown revision brief |
| Know what needs posting today | Manual memory | **Daily stockout alerts** + suggested unpublished inventory |
| Works with any tool/stack | Platform-specific | **Universal Markdown check-in** for Notion, Linear, Airtable, Slack, Feishu, Obsidian, or any Orca Bot |

## What's New in v1.2.0

Built directly from real multi-channel creator & ops workflows — replacing cryptic jargon with clarity:

- **Channel Runway Days (`0d / 1d / 3d`)** — see at a glance which channels are about to run dry (`<2d` red, `2–4d` amber, `≥5d` green), with smart anti-duplicate stock suggestions.
- **20-Second Ready-to-Post Kit** — stage each asset's `Draft / Review / Revise / Ready` state, version tag (`v1 / v2`), caption + hashtags (`Copy caption`), and local file path / Drive / Canva link (`Copy path`) right inside the review drawer.
- **Bulk Paste Import + AI Sync Prompt** — paste any bulleted list straight from your agent to create deliverables in 1 second (`zero extra permissions`), plus a one-click prompt to teach any bot your exact format.
- **7-Day Posting Streak & Weekly Report** — clicking **Archive & new day** saves today's output into a 7-day bar chart and exports a crisp Markdown weekly summary.

<p align="center">
  <img src="./assets/demo.gif" width="380" alt="Launch Desk interactive demo" />
</p>

## What's New in v1.1.0

- **Tactile Matte Studio Deck** — Dieter Rams / OP-1 inspired header readout (`01/04 SHIPPED`, `OPEN CH`, `EDITS`) with a segmented hardware LED strip.
- **2D LED Routing Matrix (`List` / `Grid` toggle)** — switch from compact list rows to an interactive pad grid (`SA / SB / YT / CR / NL / X`): glowing green = shipped, bordered square = queued, dashed = off. Click any pad to cycle state in one tap.
- **True Aspect-Ratio Media Frames** — instant visual format miniatures (`16:9`, `9:16`, `3:4` stacked cards, `DOC` editorial sheet, `REL` release badge) right beside every deliverable.
- **Broadcast Timecode Review Console** — amber mono timecode readout (`00:12`) and an interactive cue-marker rail beneath the player; click any glowing orange pin to jump straight back to that frame.

## Features

- **2D Deliverable × Channel Matrix** — filter by `All / Pending / Partial / Shipped / Notes` plus instant search. Toggle individual channel pills right on each row.
- **Inline New Deliverable Sheet** — create deliverables and choose target channels with zero blocking `prompt()` dialogs.
- **Local Artifact Review Drawer** — drag & drop local `.mp4`, `.webm`, `.png`, `.jpg`, or `.webp` files (kept 100% local via `URL.createObjectURL`). Play at `1x–2x`, pin `MM:SS` timestamps, click timestamps to jump back, tag issues in one tap, and copy a ready-to-paste revision brief.
- **Full Channel & Tag Customization** — rename, add, or delete channels, set daily targets (`0` = ad-hoc, `1–9`/day), and add or remove diagnostic tags directly inside **Manage channels & tags**.
- **Today's Stockout Alerts & "Start new day"** — track multi-post daily targets (`0/2 → 1/2 → 2/2`), jump straight to suggested unpublished assets, and clear only today's check-ins when a new day starts.
- **Spark Pool** — capture hooks, URLs, and launch ideas fast and copy intake briefs for your agent.
- **Built-in Presets & Bilingual UI** — switch between **Creator Ops**, **Indie Launch**, and **Blank Slate**. Auto-detects English or Chinese without wiping your data when toggling languages.
- **Warm Matte Charcoal & Paper Light Themes** — calm burnt-orange accents designed to feel native inside Orca.

## Install

```bash
orca plugin install https://github.com/wwshuyu29-wq/launch-desk
```

Or add from **Orca → Settings → Plugins** using the community marketplace (`stablyai/orca-community-plugins`).

## Permissions & Privacy

Launch Desk runs strictly inside Orca's **`sandboxed-ui`** sandbox with minimal permissions:

| Capability | Purpose |
| :--- | :--- |
| `workspace:read` | Displays focused workspace name in the quiet footer |
| `agent:read` | Reflects active agent state in the footer |
| `storage:own` | Persists deliverables, channels, tags, check-ins, and notes locally in Orca |

- **Zero network requests**
- **Zero telemetry or analytics**
- **Zero external CDNs or fonts**
- **JSON export / import backup** built in

## Documentation

- [Product Logic & Marketplace Listing Guide](./docs/PRODUCT_LOGIC_AND_LISTING.md)

## License

[MIT](./LICENSE)
