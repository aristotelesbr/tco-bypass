# t.co Bypass

Firefox extension that replaces `t.co` links with the real URL before you click, without going through Twitter/X's redirector.

Useful if you run Pi-hole or any DNS blocker that blocks the `t.co` domain.

<p align="center">
  <img src="assets/tco-bypass.png" alt="t.co Bypass icon" />
</p>

---

## Quick install (download & use)

- Download `tco-bypass.zip` (or build it with the command below) and keep `manifest.json`, `content.js`, and `icons/` inside.
- Firefox install-from-file: open `about:addons` → gear icon → **Install Add-on From File...** → select `tco-bypass.zip`.
- Temporary test (no zip): `about:debugging` → **This Firefox** → **Load Temporary Add-on...** → select `manifest.json`.

Build the zip manually:

```bash
zip -r tco-bypass.zip manifest.json content.js README.md icons/
```

---

## How it works

Twitter renders the final URL in the visible link text. The extension reads that text and swaps the `t.co` `href` before you click, using a `MutationObserver` to also catch dynamically loaded content.

---

## Local development

### Prerequisites

- Firefox 109+
- Node.js (optional, only to zip the bundle)

### Load temporarily

1. Open `about:debugging` in Firefox
2. Click **This Firefox**
3. Click **Load Temporary Add-on...**
4. Select the `manifest.json` file in this folder

The extension stays active until you close Firefox.

### Load permanently (without publishing)

```bash
# Package
zip -r tco-bypass.zip manifest.json content.js icons/
```

1. Open `about:addons`
2. Gear icon → **Install Add-on From File...**
3. Select `tco-bypass.zip`

> Firefox will warn that the extension is unsigned. To install anyway, go to `about:config` and set `xpinstall.signatures.required` to `false`. Or publish on AMO (see below) and it will be signed automatically.

---

## Publish on Firefox Add-ons (AMO)

### 1. Create an account

Go to [addons.mozilla.org](https://addons.mozilla.org) and create a developer account.

### 2. Replace placeholders in manifest.json

- `"id": "tco-bypass@iafud0b54.mozmail.com"` → set to your email (configured here with `iafud0b54@mozmail.com`)
- `"author"`: `aristotelesbr` (update if needed)
- `"homepage_url"`: `https://github.com/aristotelesbr/tco-bypass` (or your preferred repo URL)

### 3. Generate icons

AMO requires real icons. Minimum sizes are 48x48 and 96x96 px in PNG. Create them in Figma, GIMP, or any editor. Save as `icons/icon-48.png` and `icons/icon-96.png`.

### 4. Package

```bash
zip -r tco-bypass.zip manifest.json content.js icons/
```

### 5. Submit for review

1. Go to [addons.mozilla.org/developers](https://addons.mozilla.org/developers/)
2. Click **Submit a New Add-on**
3. Choose **On this site** (distribution via AMO)
4. Upload the `.zip`
5. Fill in:
   - Name: `t.co Bypass`
   - Description: same as `manifest.json`
   - Category: `Privacy & Security`
   - Screenshots (optional but recommended)
6. Submit for review

### 6. Review

Mozilla runs automatic (static) review and sometimes manual review. Simple extensions like this are usually approved within hours or days. You'll receive an email when it's approved.

---

## Project structure

```
tco-bypass/
├── manifest.json   ← extension configuration
├── content.js      ← script that runs on Twitter/X
├── README.md
└── icons/
    ├── icon-48.png
    └── icon-96.png
```

---

## Contributing

- Use the temporary load steps to test changes quickly.
- Before opening a PR, build the zip and validate in Firefox (temporary or install-from-file).
- Keep README/manifest in sync if you change icons or user-facing text.

## License

MIT. Veja `LICENSE`.

## Code of Conduct

Veja `CODE_OF_CONDUCT.md`.
