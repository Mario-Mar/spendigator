# Spendigator – Webshop (Übungsprojekt)

A static website: plain HTML, CSS and a little JavaScript. No backend, no build step,
no external servers. Everything that looks like a process (cart, order, contact form,
statistics) is mocked in the browser.

## 1. What you still need to do

Every place where **your own text** belongs is marked with a dashed box that says
**"Platzhalter"**, plus an HTML comment `<!-- PLATZHALTER ... -->` right above it.

To find them all: open the files in a text editor (e.g. VS Code) and search for `PLATZHALTER`.
Replace the whole `<div class="placeholder">…</div>` with your text, using `<p>` for
paragraphs and `<ul><li>` for lists. Also replace `Stand: [Datum eintragen]` at the bottom
of each legal page.

| File | What to write |
|---|---|
| `impressum.html` | Impressum (headings are suggestions, adapt freely) |
| `datenschutz.html` | Datenschutzerklärung, incl. Verantwortlicher, Datenschutzbeauftragter, ≥ 5 data categories, purposes + legal bases, cookies with **purpose and duration** (see section 3) |
| `lizenz.html` | Lizenzbedingungen: granted rights, remaining rights, restrictions, liability limitation |
| `barrierefreiheit.html` | Barrierefreiheitserklärung: the five required headings are already there |
| `ueber-uns.html` | Nizza classes for each mark (number **and** heading), your trademark search |
| `kontakt.html` | Contact details (invented address in 1060 Wien, phone, e-mail) |
| `medien.html` | Copyright holder and licence for the own media + short intro |

### Texts I wrote that you may want to check or rewrite
These are UI or marketing texts, not legal texts, but they touch legal topics:
- the cookie banner text (in every HTML file, section `id="consent"`),
- the note "Informationen zur Verarbeitung Ihrer Daten …" under both forms,
- the checkbox "Ich habe die Lizenzbedingungen gelesen und akzeptiere sie",
- the demo notes ("Demo-Website im Rahmen einer Lehrveranstaltung …").

**Assumption:** the company is called *Spendigator GmbH*. If you choose another legal
form, search-and-replace "Spendigator GmbH" in all files.

## 2. Pages

| File | Content |
|---|---|
| `index.html` | Start page (hero, how it works, example, target group) |
| `preise.html` | Shop: 2 plans, monthly/yearly toggle, add to cart |
| `warenkorb.html` | Cart, mock checkout with validation, order confirmation |
| `ueber-uns.html` | About us, the three trademark forms |
| `kontakt.html` | Contact data + mock contact form |
| `impressum.html`, `datenschutz.html`, `lizenz.html`, `barrierefreiheit.html` | Legal pages (your texts) |
| `medien.html` | Media and licences table |

The footer on every page links to Impressum, Datenschutz, Lizenz, Barrierefreiheit,
Medien and has a "Cookie-Einstellungen" button to change or withdraw consent.

## 3. Technical facts for the Datenschutzerklärung

**Cookies and storage the site really uses:**

| Name | Type | Purpose | Duration | Consent needed? |
|---|---|---|---|---|
| `spg_consent` | Cookie | Stores the cookie choice (`notwendig` or `notwendig,statistik`) | 180 days | No, technically necessary |
| `spg_stats` | Cookie | Random ID for the (mocked) statistics | 365 days, deleted immediately on withdrawal | Yes, only set after "Statistik" consent |
| `spg_cart` | sessionStorage (not a cookie) | Contents of the shopping cart | Until the browser tab is closed | No, needed for the cart |

**Mocked statistics:** with consent, each page view is only written to the browser
console (`[Spendigator Demo-Statistik] …`). Nothing is sent anywhere.

**Forms:** the order form collects company name, UID number (optional), first and last
name, e-mail, phone (optional), billing address, country, payment method and licence
acceptance. The contact form collects name, e-mail, company (optional), topic and
message. In this demo nothing is stored or transmitted; describe them as if they were real.

**External connections:** none. Fonts, images, audio and video are all hosted with the
site itself. The only third party is the **hosting provider** (GitHub Pages, operated by
GitHub, Inc., USA), which receives visitors' IP addresses in its server logs.

## 4. Media facts (for `medien.html` and Aufgabe 2)

- **Logo, emblem, favicon, app illustration, icons:** created for this project as SVG code (with AI assistance).
- **Sound mark:** synthesised from scratch with Python (sine tones + filtered noise); no samples or recordings used.
- **Motion mark video:** rendered frame by frame from the project's own SVG logo, encoded with ffmpeg.
- **Fonts:** Atkinson Hyperlegible (© 2020 Braille Institute of America, Inc.) and
  Bricolage Grotesque (© 2022 The Bricolage Grotesque Project Authors), both under the
  SIL Open Font License 1.1. Licence texts are in `assets/fonts/`. Self-hosted, so no
  connection to Google.

Note on AI-generated media: whether AI-created works are protected by copyright, and who
holds the rights, is legally unclear in the EU. Consider addressing this in your text.

## 5. Trademark: things to check (Aufgabe 3)

The three marks are: **Wortbildmarke** (logo), **Klangmarke** (sound), **Bewegungsmarke**
(animated logo). When you do your TMview / EUIPO search, also look at these well-known
reptile brands, since the logo shows an alligator:
- **Lacoste** (green crocodile in profile, worn on the chest),
- **Crocs** (crocodile logo),
- **University of Florida "Gators"** (gator head, orange and blue).

The Spendigator emblem was deliberately designed differently: only two eyes above a water
line, front view, dark green + amber, inside a rounded square, with a magnifying glass.

## 6. Publish on GitHub Pages

1. Create a free account at github.com.
2. Click **New repository**, name it e.g. `spendigator`, set it to **Public**, create it.
3. Click **uploading an existing file**, then drag in **the contents** of this folder
   (all `.html` files, `favicon.svg`, `.nojekyll` and the `assets` folder). Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch" choose `main` and `/ (root)`, click **Save**.
5. After 1–2 minutes your site is at `https://YOUR-USERNAME.github.io/spendigator/`.

To change a text later: open the file on GitHub, click the pencil icon, edit, commit.

## 7. Before you submit

- Replace every placeholder (search for `PLATZHALTER` and `[Platzhalter]`).
- Run **WAVE** (wave.webaim.org) on the live URL of **every page**, especially the start
  page. Aim for 0 errors and 0 contrast errors. Your own texts can add errors if you
  use headings out of order (h2 → h4) or empty links.
- Optionally run **axe DevTools** in Chrome.
- Try the site with the keyboard only (Tab, Shift+Tab, Enter, Space).
