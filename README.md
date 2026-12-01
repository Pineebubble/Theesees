# Theesees

A browser-local literature-reading and thinking workspace. Organize papers, connect themes, save source passages, and preserve AI conversations and your developing thoughts.

## Use it online (any computer or phone)

Open **https://pineebubble.github.io/Theesees/** in your browser. The site is the `dist` folder, published to the `gh-pages` branch with `./publish-pages.sh` (it runs the checks first) after pushing `main`.

The app's code is public, but your research is not: records, PDFs and pictures are still saved only in the browser you use, never on GitHub. Each device and browser therefore has its own workspace, and the online address has its own storage, separate from a local copy.

One-time setup, done in the GitHub repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch **gh-pages**, folder **/ (root)**.

## Use a local copy instead

1. On GitHub, choose **Code → Download ZIP**, then unzip it. Alternatively, clone this repository.
2. Open `dist/index.html` in Chrome or Edge. No build, account, API key, or package installation is required.
3. Keep the entire `dist` folder together: its scripts and styles are required.

### Recommended: the Theesees app on your computer (any browser, one workspace)

If Python 3 is installed, run Theesees's own small server from the downloaded folder:

```sh
python3 theesees-server.py
```

On Windows, use `py -3` instead of `python3` if necessary. Open **http://127.0.0.1:8765/** and leave the terminal running (Ctrl+C stops it). Besides serving the app, it keeps your workspace in a folder on the computer, `~/Documents/Theesees Workspace` (choose another with `--store`), so **every browser on that computer opens the same work**: Chrome, Edge, Safari or Firefox, with nothing to choose or reconnect. Each change is saved about a second after you make it; another browser picks it up when you open or come back to Theesees. If two browsers changed things at once, Theesees asks which to keep and saves the other as a safety copy. The folder has the same layout as a sync folder (`theesees-workspace.json`, `PDFs/`, `Pictures/`, `Conflicts/`) plus `Versions/`, one earlier copy of the workspace file per day for 30 days.

The first browser you open that already holds work saves it into the folder; an empty browser then loads it. A browser that has different work of its own is asked before anything is replaced.

**On a Mac, use it as an app:** run `./mac-app/install.sh` once. It builds **Theesees.app** into Applications (drag it to the Dock): Theesees in its own window, no browser needed. Opening it starts the server if needed, and it shares the same workspace folder as your browsers. Downloads (backups, exports) go to your Downloads folder; links to other websites open in your browser. Building the window needs Apple's command line tools (`xcode-select --install`); without them the icon opens Theesees in your default browser instead. Re-run the installer if you move the project folder. The server keeps running until you log out or restart; its messages go to `~/Library/Logs/Theesees.log`.

Only this computer can reach the server, and it refuses requests from other websites.

### Without it

`python3 -m http.server 8765 --bind 127.0.0.1 --directory dist` (or opening the file directly) also works, but then your work lives only in that one browser: keep using the same browser and address. File URLs and localhost have different storage; switching can make your existing records appear absent. File-URL storage behavior also varies by browser.

## Important: your research does not live in this repository

This repository contains application code and design assets, not personal papers or conversations. Downloading it on another computer starts a separate workspace.

- Records, pasted text, passages, conversations, replies, and key thoughts use browser localStorage.
- Attached PDFs use browser IndexedDB.
- Attached pictures in comments also use IndexedDB. Theesees asks the browser to keep this storage permanently; clearing this site's browsing data still deletes it.
- **Backup & restore** (top right) downloads one .zip with everything in this browser: records, every attached PDF (named after its paper) and the pictures in comments. You can open it like any ZIP. **Restore** shows what a backup contains next to what's in the browser now, then replaces the browser's contents, first downloading a safety backup of them. Older records-only .json exports can be restored too (PDFs and pictures already in the browser are kept). This is also how to move your workspace to another computer or browser.
- **On one computer, in any browser:** open Theesees through `theesees-server.py` (see above); the workspace is then also kept in a folder on that computer and shared by all its browsers. To share it with a second laptop too, start the server with `--store` pointing inside Dropbox, Google Drive or OneDrive on both.
- **Sync folder** (in Backup & restore; Chrome or Edge on a computer; not shown while the Theesees app on your computer is keeping the folder): choose a folder that your laptops share, such as one inside Dropbox, Google Drive or OneDrive (or on a USB stick you carry). Theesees saves your workspace there a few seconds after each change (`theesees-workspace.json`, `PDFs/`, `Pictures/`) and, when you open it on the other laptop or come back to the tab, loads newer work from the folder. If both laptops changed things since they last synced, or one overwrote the other's latest save, it asks which version to keep; the other is kept (a backup download, or the folder's `Conflicts/` subfolder). Wait for your sync app to finish before switching laptops. After a browser restart, Chrome may ask you to **Reconnect sync folder** (a button in the overview line).
- A reminder ("Not backed up yet" / "Back up · last 9 days ago") appears in the overview line when you have unsaved changes and no backup in the last 7 days. Keep backups somewhere safe, such as a cloud drive.
- There is no cloud sync. GitHub does not synchronize research data.
- Do not commit exported research, backups, private conversations, or PDFs to this public repository (`.gitignore` already excludes backups, JSON exports and PDFs).

## Features

- Editable colored theme folders and connections, shown in a collapsible **Themes** map at the top of the Literature page. Click a theme to list only its papers; click empty space to show them all.
- Pull-out literature drawer; editable title, authors, and year.
- PDF reading with PDF.js: select text in a PDF to save it as a passage (page filled in automatically); saved passages are found and highlighted in the PDF, and “Show source” jumps to them. Matching ignores line breaks, hyphenation, ligatures and punctuation, and falls back to an approximate match for lightly edited quotes. Scanned PDFs without a text layer cannot be searched (no OCR).
- Pasted-text reading and editable source passages. Long passages collapse to a few lines with “Show full passage”.
- Everything you add can be edited and deleted: themes and connections, papers (details, DOI, text, themes, attached PDF), passages, discussions (title, text, status, platform), comments (including their linked passage), thoughts and evidence links, and outline parts.
- Source-linked discussions with paper and theme filters.
- Original imported conversations preserved alongside new comments and pasted AI replies.
- Comments support **bold** and *italic* (B / I buttons or ⌘B / ⌘I) and pictures: add them with the button, paste a screenshot into the comment box, or drop files on it. Pictures are stored in the browser's file storage next to PDFs (large ones scaled to 2000px), open full-size on click, and are deleted when their comment or discussion expires from Trash.
- Flat paper-note conversation timelines; optional subthreads tucked behind parent notes.
- Key-thought markers, editing, and Trash with 30-day recovery; **Empty Trash** deletes everything in it for good (after a confirmation).
- **Thoughts**: claims in your own words. Promote a comment or passage with “→ Thought”, link passages as *supports*, *challenges* or *qualifies*, track status (Hunch → Developing → Defensible, or Abandoned), and filter for thoughts that need work (no evidence, no counter-evidence, no theme, not in the outline).
- **Outline**: arrange thoughts into numbered sections and subsections by drag-and-drop or menus, add a one-line argument per part, and export Markdown with evidence quotations, author–year–page citations, and a reference list. Citations are a simple author–year style, not a full citation style such as APA.
- **Outline → Write**: a writing area for each section and subsection, beside the thoughts placed there. In its sidebar, drag a section or subsection to reorder it (a section brings its subsections along) and use **×** to remove one (writing goes to Trash). Bold/italic, autosave, word counts per subsection, section and in total; **Insert thought** adds a thought with its citation, **Quote** adds the passage itself in quotation marks with its citation, and any saved passage can be quoted or cited from the picker; **Cite** adds a passage citation (e.g. *(Hlavac et al., 2026, p. 1)*) and **Cite a paper** adds *(Author, Year)*; citation labels follow later corrections to a paper. **Aa** cycles the selected words through Sentence case, Title Case, UPPERCASE and lowercase (also in discussion comments), keeping acronyms. Pasted text keeps paragraphs, bold and italic only. **Export text** copies the section or the whole draft (with formatting, for Word or Google Docs) or downloads it as .doc, Markdown or plain text, optionally with APA references. Markdown export includes the written text and lists every cited paper in the references; removing a part that has writing moves it to Trash.
- Trash expiry runs while open or on the next opening. Existing deleted records get a fresh grace period when this policy is introduced. Surviving replies retain routing links.
- **Add several papers** at once from PDFs and/or pasted DOIs. Title, authors and DOI are read from each PDF (its own title/author fields, the largest text on page 1, DOIs in the first pages) and, optionally, completed online from **Crossref**, plus **OpenAlex** if you save a free OpenAlex API key (better for books and non-English work). Only DOIs, or titles with the first author's surname when a PDF has no DOI, are sent; PDFs stay in the browser. A title search fills details in only on a near-certain match; otherwise it offers up to three possible matches to pick from, and each row has **Find online** to search again after correcting the title or author. Everything is shown for review first, and papers already in the library are flagged.
- Literature is grouped by each paper's first theme, in theme-map order.
- **Related literature** on a paper lists up to four papers that share the most themes with it, each once, with links to the theme folders for the rest.
- **Search everything** (Search in the top bar, ⌘K / Ctrl+K, or /): papers, the text inside every PDF and pasted source, passages, discussions (titles, notes, comments, imported chats), thoughts and your writing. Case and accents are ignored, several words must all appear, and "quoted words" must appear together. Results are grouped by kind with the match highlighted; ↑/↓ and Enter open one where it was found (a PDF opens on the matching page with the words highlighted; a comment is scrolled into view). Each PDF's text is read once and kept in browser storage, so later searches are instant.
- **Search in a PDF**: a search box under the PDF viewer's controls (or ⌘F / Ctrl+F) finds words anywhere in the PDF, ignoring case, line breaks and hyphenation. Every hit is tinted, the current one is stronger, and ↑/↓ (or Enter / Shift+Enter) step through them. Scanned PDFs without selectable text can't be searched.
- **Reading bookmark**: **Bookmark here** marks where you stopped in a PDF (page and spot, unaffected by zoom) or in pasted text. A marker shows it, **Go to bookmark** returns to it, and reopening the paper jumps back to it.
- Theme colours carry through: thoughts, outline cards, saved passages and discussion quotes are edged in the colour of their (first) theme.
- **APA 7 references** for each paper: built from the Crossref record during import (journal, volume, issue, pages, publisher, editors, DOI) or from the paper's own fields, shown with italics on the paper and in the Literature stack, editable in Edit details (with Generate), copyable with italics, filled in for older papers from the Literature ⋯ menu, and used for the Outline export's reference list. Titles keep their capitalisation; APA's sentence case for article and book titles is left to you.
- **About** page: what the tool is for, an editable card about the researcher (saved with your records), a few numbers about your reading and writing, and some small celebrations (marking a paper Read or a thought Defensible).
- **Translate** into English or Chinese (中文; the choice is remembered): select text anywhere (a PDF, source text, a passage, a comment) and click **Translate**. Quick translation uses Chrome's built-in translator (desktop Chrome 138 or later): it runs on your computer, downloads each language pack once after a click, and sends nothing anywhere. **Copy for AI translation** copies the text with instructions (translation, key terms, culture-specific notes) to paste into Claude or ChatGPT.
- File pickers use the app's own English button (“Choose a file…”) instead of the browser's, which follows the browser's language.
- **Sync from Zotero** (in Zotero / import, when Theesees is opened through `theesees-server.py` or the Mac app): read and annotate in Zotero, think and write here. Each highlight or underline becomes a passage under its paper (papers are matched by DOI or title, not duplicated); a comment you wrote on a highlight becomes a discussion linked to that passage; a note with no quoted text becomes a discussion under the paper. Each passage has **Open in Zotero**, which opens the PDF at that highlight. Syncing again adds what is new and updates what changed in Zotero; it never deletes anything in Theesees, never overwrites a comment you edited here, and what you deleted here does not come back. Nothing is changed in Zotero. Needs Zotero open with Settings → Advanced → “Allow other applications on this computer to communicate with Zotero” ticked. Your own library only (not group libraries); drawings and standalone Zotero notes are not imported.
- Zotero CSL-JSON bibliography import (works everywhere, including the website).

No live AI calls (the optional Crossref/OpenAlex lookups are the only network requests), automatic conclusions, or PDF OCR. A PDF match shows where a quote appears; it is not a check of your interpretation. Shared chat URLs alone do not import contents. Vendor-specific JSON chat exports are retained as raw text, not reconstructed.

## Ask AI (side chat: Claude or ChatGPT)

**Ask AI** (bottom right, on every page) opens a chat panel. Choose **Claude** or **ChatGPT** at the top; each reply is labelled with who wrote it, and you can switch mid-conversation; drag its left edge to resize it (double-click the edge to reset). With **Include this page** on, your message carries what you are looking at: the paper with the whole PDF's text (marked with page numbers; very long PDFs are cut off at about 300,000 characters), all its saved passages and its discussions, a thought and its evidence, the section you're writing, a discussion, or your literature list, plus any text you've selected.

Two more switches give the AI the bigger picture:

- **Project overview** (sent with every message): your research question (from the About card), your **notes for the AI** (the *What the AI knows* button; saved with your records), progress, themes, papers with status and relevance notes, thoughts with their evidence counts, the outline with word counts, and recent discussions. Titles and notes only, so it stays small; *What the AI knows* shows exactly what is sent.
- **Library search** (per question): the passages, PDF pages, source texts, comments, thoughts and draft paragraphs from all your papers that share words with your question (rarer words count for more), numbered with their sources. It is keyword-based, so use the words your sources use.

**Keep this answer** saves a reply (and your question) as a discussion, new or existing, so it shows up in search and the AI sees it next time; it can also become a thought.

It runs through Claude Code (for Claude) or OpenAI's Codex CLI (for ChatGPT) on your own computer, using your existing Claude or ChatGPT subscription, so there is no API key or extra cost:

**First-time setup** (once per computer; the panel's **Setup** button shows the same steps with copy buttons):

1. Check Node.js 18 or newer with `node --version`; if it's missing, install the LTS version from [nodejs.org](https://nodejs.org).
2. Install at least one assistant and sign in once:
   - Claude: `npm install -g @anthropic-ai/claude-code`, then run `claude` and sign in (type `/exit` to leave).
   - ChatGPT: `npm install -g @openai/codex`, then `codex login`.
3. Get this folder: `git clone https://github.com/Pineebubble/Theesees.git` (or Code → Download ZIP), or `git pull` to update it.
4. Each time you want to chat: `cd Theesees`, then `node ai-bridge.mjs`, and keep that window open (Ctrl+C stops it). The old `node claude-bridge.mjs` also works.
5. In Ask AI, paste the key the helper prints and click Connect (once per browser). If Chrome asks to let the site access devices on your local network, click Allow.

If something goes wrong: “Port 8790 is in use” means the helper is already running in another window; “…isn’t installed (or signed in)” means step 2 for that assistant; a key mismatch means copying the key again (each computer has its own; `node ai-bridge.mjs --new-key` makes a new one).

`ai-bridge.mjs` listens on this computer only (127.0.0.1:8790), answers only the Theesees website and local copies on port 8765 (add another with `THEESEES_BRIDGE_ORIGIN=…`), and only requests carrying its key, stored in `~/.config/theesees/bridge-key` (`--new-key` makes a new one). Each assistant runs in an empty folder with its tools switched off: no commands, no reading or changing files, no opening web pages. Claude Code runs with no MCP servers; Codex runs read-only, without its shell, file-editing, image, browser, computer-use, plugin, app and hook tools, and without your Codex settings. The one exception is **Web search** (a switch in the panel, on by default), which returns search results and links for finding sources and never touches this computer; links in replies open in a new tab. Each message's size (not its text) is printed in the bridge's window. Messages and page context go to Anthropic (Claude) or OpenAI (ChatGPT) through their own tools, as when you use them directly. For ChatGPT, the model menu sets how much it thinks (Quick, Default, Thorough). Conversations are kept in this browser only. Works in Chrome; other browsers may block a website from reaching your computer.

## Developer checks

With Node.js installed, run from the repository root:

```sh
node reader-check.cjs
node discussion-check.cjs
node blocks-check.cjs
node trash-check.cjs
node claims-check.cjs
node outline-check.cjs
node pdf-check.cjs
node scripts-check.cjs
node lit-check.cjs
node draft-check.cjs
node backup-check.cjs
node search-check.cjs
node ask-check.cjs
node sync-check.cjs
node zotero-check.cjs
node projects-check.cjs
python3 server-check.py
```

These cover reader logic, text cleanup, replies/subthreads, metadata preservation, Trash expiry, thoughts/evidence links, outline ordering and Markdown export, PDF passage matching, and that all app scripts load together without name clashes. They are not full browser tests. Latest visual changes have not been browser-verified because local-file automation was blocked.

`?sandbox=1` separates test records, but PDF storage is shared; do not use real PDF IDs for destructive tests.

## Fonts

Figtree and IBM Plex Mono are bundled in `dist/fonts` under the SIL Open Font License 1.1 (licence texts included there), so the app makes no font requests to the internet.

PDF.js 3.11.174 (Mozilla, Apache 2.0) is bundled in `dist/vendor/pdfjs` and loaded with `isEvalSupported: false`, which closes CVE-2024-4367 for this version.
