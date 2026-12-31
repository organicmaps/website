# Organic Maps Website - AI Agent Guide

This is a multilingual static website built with [Zola](https://www.getzola.org/) for the Organic Maps app, deployed via Cloudflare Pages.

## Architecture & Key Concepts

### Multilingual Structure

- **Default language**: English (`en`) - base content in `content/_index.md`, `content/news/_index.md`, etc.
- **Translations**: Suffixed files like `_index.ru.md`, `index.de.md` for each language
- **30+ languages** configured in `config.toml` under `[languages.XX]` sections
- Each language must define `taxonomies` and `translations` keys in config
- URL structure: `/` (en), `/ru/`, `/de/faq/`, etc.

### Taxonomy System (Critical Pattern)

Zola uses taxonomies to auto-generate category pages:

1. **FAQ taxonomy**: Each FAQ question has `taxonomies: faq: ["app"]` in frontmatter
   - English categories are lowercase slugs such as `app`, `map` and `bookmarks-and-tracks`. They also identify shared topic links across languages.
   - Auto-generates: `/faq/` (list of categories) and `/faq/app/` (questions in category)
   - Templates: `templates/faq/list.html` (all categories), `templates/faq/single.html` (category questions)
   - Questions sorted by `extra.order: 40` in frontmatter

2. **News taxonomy**: Posts have `taxonomies: news: ["Releases"]` or `["Press"]`
   - Auto-generates category pages like `/news/releases/`
   - Date-based folders: `content/news/2024-03-18/323/index.md`

Zola supplies taxonomy values alphabetically. FAQ listings, menus and translation status place `extra.faq_last_categories` last. Include every localized Linux category ID in that config list. `extra.faq_category_titles` preserves Android Auto and Apple CarPlay capitalization in their separate topics without changing answer URLs.

### Template Hierarchy

- `base.html`: Main wrapper, handles RTL languages, meta tags, resource detection (page/section/term/taxonomy)
- `index.html`: Homepage only (extends base)
- `page.html`: Generic page template
- `news/single.html`, `faq/single.html`: Taxonomy term pages
- `news/page.html`: Individual news post

### Tera Components

In content Markdown, call components with `{{ <name arguments /> }}` syntax:

- `{{ <badges lang /> }}` → App store download badges
- `{{ <screenshot src='/images/screenshots/hiking.jpg' alt='Hiking' /> }}` → Responsive image
- Content component templates live in `templates/shortcodes/` as `.html` or `.md` files and declare their interface with `{% component ... %}`. Shared template components also live directly in `templates/`: `_news_media.html` renders news galleries and `_news_preview.html` resolves parent-folder covers.

### Resource References in Templates

Zola distinguishes resource types:

- `page`: Individual content file (`index.md`)
- `section`: Directory index (`_index.md`)
- `term`: Taxonomy value page (e.g., `/faq/app/`)
- `taxonomy`: Taxonomy root (e.g., `/faq/`)

Access with `get_page(path="donate/index.md")` or `get_section(path="news/_index.md")`.

### Donation Checkout

The main donation page and focused `/donate/subscribe/` landing page include
`templates/_donate_form.html`. Both take localized labels from the subscribe
page's `extra.form`. The main page's Markdown contains `<!-- donation-impact -->`
and `<!-- donation-methods -->` exactly once, in that order; its template rejects
missing, duplicate or reordered markers. JavaScript enables currency selection
and scales presets together; without it, the form submits EUR consistently.
The checkout card uses the subscribe page's language and the shared
`extra.rtl_languages` setting for direction, so English fallback labels remain
left-to-right inside a right-to-left page.

### Translation Function

Use `{{ trans(key='faq-menu-title', lang=lang) }}` to get localized strings from `config.toml` `[translations]` sections.

## Developer Workflows

### Local Development

```bash
zola serve           # Live preview at http://127.0.0.1:1111
zola build           # Generate static site in public/
npm test             # Offline tooling regressions
python3 tools/test_navigation.py # Template and navigation regressions (requires Zola)
npm run test:browser # Browser regressions against public/ (build first)
npm run format       # Format MD + SCSS (stylelint + prettier + js-beautify)
npm run upgrade      # Update npm dependencies
```

Install Python dependencies from `tools/requirements-check.txt` for translation
checks, or `tools/requirements-telegram.txt` (which includes the check dependencies)
for Telegram publishing and the complete test suite.

For the browser tests, install Node dependencies with `npm ci`, then install
Chromium once with `npx playwright install chromium`. Run `zola build` before
`npm run test:browser`. The browser suites exercise the rendered site with local
request mocks or an offline local file. Checkout tests also read the declared
security headers. The Python navigation suite builds isolated fixtures and the
site with Zola.

### Where the tooling lives

Every helper script is in `tools/`, and they are **run from the repository
root** — `python3 tools/translate_check.py --all`, not `cd tools`. Each one
locates the corpus from its own file position rather than from the working
directory, so a sweep launched from elsewhere still reads the whole site
instead of quietly finding nothing; but the paths you pass in, and the paths
they print, are relative to the root.

The modules import each other by bare name (`from translate_check import …`),
which works because `tools/` is on `sys.path` whenever one of them is the
script being run. Anything outside `tools/` that imports them — the commit
hook, the test suite — adds `tools/` to `sys.path` explicitly.

### Adding Content

#### New FAQ Question

1. Create `content/faq/category-name/question-slug/index.md`
2. Frontmatter:
   ```yaml
   title: Full question text
   description: SEO description
   taxonomies:
     faq: ["app"] # or "map", "bookmarks-and-tracks", etc.
   extra:
     order: 40 # Controls sort order within category
   ```
3. Zola auto-adds to appropriate category page
4. For translations: create `index.ru.md`, `index.de.md` in same folder

#### New News Post

1. Create `content/news/YYYY-MM-DD/NNN/index.md` (NNN = sequential number)
2. Frontmatter:
   ```yaml
   title: "Post title"
   date: 2024-03-18T17:45:35+00:00
   slug: "url-friendly-slug"
   taxonomies:
     news: ["Releases"] # or ["Press"] for external links
   ```
3. **CRITICAL**: Run `./tools/fix_news_translations.sh` after adding translated news files
   - Creates required `_index.XX.md` files for proper translation processing
4. When adding or replacing an MP4, capture a frame that shows the feature and
   commit a WebP poster under `static/video-posters/`, mirroring the video's
   path under `content/`. All translations share it. See “Video thumbnails”
   in the repository root’s `README.md` for the command and preview check.

#### New Language

1. Add to `config.toml`:
   ```toml
   [languages.XX]
   taxonomies = [
     {name = "faq", feed = false},
     {name = "news", feed = true},
   ]
   [languages.XX.translations]
   faq-menu-title = "Translated FAQ"
   language = "Language Name"
   # ... other translation keys
   ```
2. Create translated content files with `.XX.md` suffix
3. Add the language to `extra.rtl_languages` in `config.toml` if it is right-to-left.
4. If `content/donate/subscribe/index.XX.md` is one of them, two things do **not**
   follow automatically:
   - `translate_md.py` does not touch `extra:`, so all `extra.form.*` labels
     must be translated by hand — `{amount}`, `{min}` and `{max}` are placeholders
     the JS substitutes and must survive verbatim. `translate_check.py` warns on
     any that are still English.
   - `SITE_LANGS` in the sibling `donate-api/src/config.ts` must list `XX` too.
     It is what `sitePathPrefix()` uses to build the return URLs, so a language
     missing there sends the donor back to the English `/donate/thanks/` after
     paying, with no error anywhere.

### Menu & Navigation

- Top menu built dynamically in `templates/top_menu.html`
- Reads pages via `get_section()` and `get_page()`
- The top menu looks up each destination with `lang=lang, allow_missing=true`, then strictly loads the default-language resource if its translation is absent. Missing required default resources stop the build.
- The bottom menu builds its inventory from default-language resources, then looks up each translation directly using the resource's `relative_path`. Missing translations retain the default resource. The source filename distinguishes sections from pages independently of the checkout directory and translated URL.
- Menu labels, language-selector names and donation checkout text declare their own language so assistive technology can pronounce them correctly. The checkout API still receives the donation page's language for its return URLs.
- Menu titles from `extra.menu_title` in content frontmatter

### Styling

- Main styles: `sass/main.scss`
- Modular imports: `sass/_language_selector.scss`, `sass/_top_menu.scss`
- Dark mode: `@media (prefers-color-scheme: dark)` blocks
- RTL support: `extra.rtl_languages` in `config.toml` controls document and checkout direction.
- Responsive design: Flexbox and grid layouts with narrow-screen overrides

### Static Assets

- `static/_redirects`: Cloudflare redirect rules (e.g., `/support-us → /contribute/`)
- `static/_headers`: Cloudflare security headers and `noindex` for the production `pages.dev` alias (Pages adds it to previews)
- `static/images/`, `static/logos/`, `static/sponsors/`: Media assets

### URLs across production and previews

- Use root-relative URLs for browser navigation and assets hosted by this site (`/main.css`, `/js/…`, `/de/faq/`). A path relative to the current page, such as `main.css`, breaks on localized and nested pages.
- In templates, use a full resource's `.path` for an internal link. Entries in `.translations` are summaries: their `.path` identifies a content file, so use their `.permalink` with `config.base_url` stripped for browser navigation. For a cache-busted asset, use `get_url(path="…", cachebust=true) | replace(from=config.base_url, to="") | safe` so the hash remains but the browser loads the asset from the current deployment.
- Keep absolute URLs where the consumer needs them: canonical and hreflang tags, OpenGraph and structured data, sitemaps, external services, and the donation form's cross-origin API action. A preview that tests payments must explicitly target a staging API; a relative form action would hit the Pages site instead.
- Do not hard-code `https://organicmaps.app` for new same-site links. Markdown `@/…` links are still required for translation-aware cross-references; Zola expands them using `base_url`, so preview builds need a deployment-specific `base_url` if those links must stay on the preview. Do not blindly replace URLs in rendered Markdown: an article may intentionally quote or link to the public site.
- News and FAQ landing pages are taxonomy output, with non-rendered section stubs. In Markdown, resolve a landing URL with `get_url(path="news", lang=lang, trailing_slash=true)` and strip `config.base_url`. Keep the label outside the expression for translation, and check the rendered destination in the navigation suite.

## Common Patterns

### Embedded FAQ

Special single-page FAQ at `/faq/embedded-faq/` for in-app display. Template handles language switching via `?lang=XX` query param.

### Language Selector

Pure CSS dropdown using hidden checkbox trick (`input.lang-menu-trigger`). JavaScript stores the selected language in `localStorage` and keeps each translation link’s query and fragment current as readers navigate between sections.

### Preview Images

OpenGraph images use `resource.extra.preview_image` first, then an automatic parent-folder news preview, then the first JPEG/PNG/WebP asset in sorted filename order, falling back to `images/screenshots/prague.jpg`. Explicit local previews must exist or the build stops. When a published JPEG/PNG preview has a lowercase `.webp` sibling with the same filename stem, keep the published preview URL for sharing. Galleries and Telegram use the WebP. Key `extra.media_alt` by the gallery filename.

If a bundled post in `content/news/YYYY-MM-DD/NNN/` needs a separate sharing cover, use `content/news/YYYY-MM-DD/NNN-preview.webp`. An existing `NNN-preview.jpg` takes priority. The shared `news_parent_preview` component finds it using the source folder ID, independently of translated public slugs. No preview YAML is needed in any language. The cover stays out of article galleries and Telegram media discovery, and is included in the image sitemap. Keep the lookup shared between page metadata and sitemap generation.

### Matching substrings in templates

Use containing, not matching, use pat="substring" argument (no regexes), detailed Tera documentation: https://keats.github.io/tera/

```tera
{% if path is containing(pat="xXx") or path starting_with(pat="prefix/") or path ending_with(pat="/suffix") %}
    Bad
{% endif %}
```

## Deployment

- **PR**: Auto-deploys preview at unique URL
- **Merge to master**: Deploys to production https://organicmaps.app
- Build process: Cloudflare Pages runs `zola build`

## Project Conventions

- **File naming**: Use `index.md` for pages, `_index.md` for sections
- **Date format**: ISO 8601 with timezone (`2024-03-18T17:45:35+00:00`)
- **Slugs**: Lowercase with hyphens; preserve published values
- **Image optimization**: Store content-related images at the same content folder. Store global images in `static/images/`, use components for consistent rendering
- **Config order**: Sort language sections and translation keys alphabetically in `config.toml`

## Translating markdown

`translate_md.py` translates any markdown file — with or without frontmatter — into the site's languages, preserving every link, list marker, attribution and Tera expression or component call. Use it for Telegram posts, site articles and release notes alike.

```bash
python3 tools/translate_md.py post.md --langs ru,de,fr
python3 tools/translate_md.py post.md --telegram -o tmp/tg-post/   # channel languages
python3 tools/translate_md.py content/news/2026-08-04/630/index.md --all
python3 tools/translate_md.py post.md --langs ru --dry-run         # cost, no API call
```

It translates `title:` and `description:` **and nothing else in the frontmatter** — `extra:` is copied verbatim, so a page that keeps user-visible text there (`extra.menu_title`, the donation form's `extra.form.*` labels, news image descriptions in `extra.media_alt`) needs those translated by hand. `translate_check.py` warns when one is still identical to English, and when a translation omits an English `extra.media_alt` entry (including an empty value for a decorative image). It leaves `date:`/`slug:`/`taxonomies:` verbatim, rewrites `@/…/index.md` links to the translated page when that page exists, applies the glossary below, and runs the tidy-up passes (native quotes, brand unquoting, ellipsis, link-label hygiene, register where DeepL supports it). **Output is a draft**: wording and the expected target-language register still need the proofreading pass.

Complete code blocks, comments and Tera expressions are protected before
segmentation, and formatting that crosses a soft line break stays in one valid
XML payload. Cleanup repairs prose and link labels while code, URLs, anchors
and component arguments remain protected. Link localization applies only to
Markdown link targets so examples inside code retain their literal contents.

Two behaviours worth knowing, both established by measurement:

- **Brands stay visible to the translator.** Hiding them behind placeholders wrecks word order — "OpenStreetMap data as of August 4" came back as "OpenStreetMap Теперь включены данные…". Identity entries in the glossary keep them Latin instead. Languages that transliterate brands and have no glossary (`hi`, `ml`, `te`, `fa-IR`) keep placeholder protection.
- **Formality** is requested for every DeepL target that supports the option — `prefer_more` for Russian and `prefer_less` for the other supported languages. The other formal-by-default languages (`uk`, `be`, `cs`, `lt`, `hi`, `mr`, `te`, `ml`, `fa-IR`, `ko`) need the review pass because DeepL cannot request their expected register. Chinese and Indonesian are made informal mechanically (您→你, Anda→kamu) because their polite form is a bare pronoun with no verb agreement. `detect_register()` and `register_ok()` report the result.

## Keeping translations correct

These are the invariants a translated markdown file must hold. Each one was broken somewhere in this repo and cost a repair pass; `tools/translate_check.py` enforces most of them.

**Identifiers are not prose. Never translate:**

- Product names — `Organic Maps`, `OpenStreetMap`, `iD Editor`, `Google Play`, `App Store`, `F-Droid`, `Obtainium`, `Accrescent`, `Weblate`. This holds in every language and every script: not `Organiese kaarte`, not `Οργανικούς Χάρτες`, not `الخرائط العضوية`, and **not transliterated** either — not `ऑर्गेनिक मैप्स`, `ఆర్గానిక్ మ్యాప్స్` or `ഓർഗാനിക് മാപ്`. Only `Android` and `iOS` may be transliterated in non-Latin scripts.
- Contributor names in `_(Name)_`, `(Name)` and `-- Name` credit lines.
- Heading anchors — `{#osm-note}`, `{#engines}`, `{#install}`. A translated anchor breaks every link pointing at it and fails the Zola build.
- OSM tags and values — `craft=*`, `parking_entrance`, `healthcare=*`.
- Anything inside a code span, a Tera expression or component call (`{{ ... }}`), or a URL.

**Never change `slug:` or `aliases:`.** They are published URLs. Corrections can be added by new aliases or redirects.

**Structure must match the English source**: same paragraphs, bullets, headings, links, and `_(Contributor)_` attributions, each attribution at the end of its bullet.

**Write one paragraph per line.** Do not hard-wrap prose. This keeps content edits easy to review and avoids visible spaces from soft line breaks in CJK. Structural checks compare blank-line-separated blocks, so soft wrapping alone does not change the fingerprint.

**`[label](target)` takes no space.** `[label] (target)` does not parse — it renders as literal text, which happened to 78 links here.

**Point readers at their own language's Telegram group** where one exists (`ar de es fa-IR fr it pt ru tr uk zh-Hans`), otherwise the English chat. The "Join local communities" list is the exception: it names every chat on purpose.

**Localize `@/…/index.md` links** to `@/…/index.LANG.md` when that translation exists, so a translated page does not send the reader to the English one.

**Watch the glossary in non-map contexts.** Terminology substitution is context-blind: `track → 轨迹` turned "no tracking" in the privacy policy into "no GPS traces". Translate such text with `use_glossary=False`.

## Formatting and validating on commit

`npm run hooks:install` points `core.hooksPath` at `.githooks`, so committing
runs `.githooks/pre-commit` on **staged** files. It rejects a `[label] (target)`
link with a space, rejects a non-ASCII heading anchor, and runs
`translate_check.py` — reporting only errors the change **introduces**, since
much of the corpus carries known drift and blocking on that would stop anyone
editing those files for unrelated reasons. Bypass once with `--no-verify`.

The hook deliberately does **not** format: formatting would add unrelated
changes to the staged content. Translation checks count blank-line-separated
blocks, so joining soft line breaks does not change the fingerprint. Run
`npm run format` deliberately, as its own commit.

CI (`.github/workflows/check.yml`) enforces the two syntax guards corpus-wide
and runs `npm run check` (`tools/translate_check.py --all`) as a report, alongside
the Zola build.

## Validating a translation

`translate_check.py` compares a translation against its English source and reports what broke. `translate_md.py` runs it automatically after each language and exits non-zero if anything is ERROR-level, so it can gate a publish step.

```bash
python3 tools/translate_check.py content/news/2026-08-04/630/   # whole folder
python3 tools/translate_check.py index.md index.ar.md ar        # one file
```

ERROR blocks publication — structural mismatch against the source (blocks, bullets, headings, links, attributions, Tera expressions/components), leftover `<x>`/`<a0>` tags, a link that lost its opening `[`, an attribution moved out of its bullet, a lost brand, or a word spliced from two alphabets. Warnings cover polish: register in the body and reader-visible frontmatter, straight quotes, `...`, quoted brands, and suffixes stranded outside a link.

A frontmatter string that is genuinely the same word in both languages —
Dutch and Italian "Privacy", German "Name (optional)" — declares it explicitly
with `extra.translation_keeps_source: ["extra.menu_title"]`, pasting
the path out of the warning. It is verified rather than obeyed: naming a field
the English source lacks, or one that is no longer identical, is an ERROR, so
the declaration cannot outlive the situation it describes. Reach for it only
when the word really is the translation — Italian "Donate" and Occitan "News"
looked exactly like this and were simply untranslated.

Calibrated against the 383 human-proofread translations of the 2026 posts: 380 pass. The three that do not are genuine defects that review missed — `de` and `zh-Hans` both lost the "Join beta testing" heading in the May release, and `mr` dropped "Organic Maps" entirely. Checks were narrowed where the corpus proved them wrong: mixed-script detection applies only to Cyrillic and Greek, since Arabic `وGoogle`, Chinese `上的FAQ翻译` and Telugu `OpenStreetMapలో` are all correct.

## Terminology glossary

`tools/translation_glossary.tsv` is the source of truth for domain terminology in every language. It was mined from the site's own proofread translations (see `tmp/glossary_extract.py`) and is enforced automatically when translating with DeepL — it is what stops "bookmarks" becoming _закладки_ or "tracks" collapsing into "routes".

```bash
python3 tools/deepl_glossary.py sync     # upload/refresh from the TSV
python3 tools/deepl_glossary.py check    # show what it changes, per language
python3 tools/deepl_glossary.py list     # what DeepL currently stores
```

From any translation script:

```python
from markdown_xml import to_xml, from_xml
from deepl_glossary import get_glossary_id, get_local_terms, apply_repairs

payload, ctx = to_xml(markdown)      # markdown -> XML DeepL can reposition
# ... translate payload with tag_handling=xml, ignore_tags=x, glossary_id=gid
text = apply_repairs(from_xml(translated, ctx), lang)
```

- `get_glossary_id(lang)` — `None` means translate without a glossary.
- `get_local_terms(lang)` — terms to substitute after translating.
- `apply_repairs(text, lang)` — undo known translator defects in the output.

`markdown_xml.py` maps markdown to XML tags so the translator repositions formatting grammatically instead of mangling it, and is content-agnostic: the same module serves Telegram posts, site articles and release notes. Its test suite (`tmp/test_xml_roundtrip.py`) requires no API key and asserts three properties over all 2,900+ markdown files in the repo — exact round-trip, payload purity (nothing untranslatable reaches the translator), and correct tag classification per construct.

Two constraints shape the design, both verified against the API:

- **The DeepL Free plan stores exactly one glossary.** One glossary per language is therefore impossible (the second create returns 456 "Too many glossaries"). Instead a single _multilingual_ v3 glossary holds one dictionary per language; its ID works in ordinary v2 `/translate` calls.
- **Dictionaries are keyed by base language code.** `pt-PT`, `pt-BR` and `zh-Hans` are rejected as dictionary targets, so `pt` and `pt-BR` share one `pt` dictionary. `deepl_glossary.py` uploads only the entries the two variants agree on and returns the rest through `get_local_terms()` for post-translation substitution — the same path used by the 11 languages DeepL glossaries do not support at all (af, ca, cy, eu, fa-IR, gl, hi, ml, mr, oc, te).

When adding a term, prefer one that is unambiguous in every context: whole-word substitution is context-blind, which is why "steps", "note", "style", "place" and "search" are deliberately excluded. Terms with contradictory evidence are listed under NEEDS NATIVE REVIEW at the bottom of the TSV rather than guessed at — currently the recorded-track term for `ar`, `cs`, `el` and `he`, where the existing translations use one word for both "track" and "route".

## When translating content from English:

- The glossary above covers these mechanically for DeepL; the notes below still apply to manual and LLM proofreading.
- For "bookmark" or "bookmarks" (a saved favorite place), use "метка" or "метки" in Russian and "мітка" or "мітки" in Ukrainian.
- "track" (recorded path on the map that user walked) to Russian, use word "трек"; for Lithuanian, use word "trasa"
- For imported polygon areas, read and follow the [shared terminology](https://github.com/organicmaps/organicmaps/blob/master/docs/TRANSLATIONS.md#polygon-areas). When the sibling app checkout is available, read `../omim/docs/TRANSLATIONS.md` locally (path relative to this repository's root).
- "route" to Russian, use word "маршрут"
- "icon" or "icons" (place's image symbol on the map), use word "иконка" или "иконки" for Russian
- "outdoors" or "outdoors style" or "outdoors map style" use "стиль для активного отдыха" for Russian, use "режим Активний відпочинок" for Ukrainian.
- "map" use "мапа" for Ukrainian and Belarusian.
- use "…" instead of "..."
- use the informal / familiar second-person address (the casual "you" a brand uses to speak to a single user) consistently in every language that distinguishes formal from informal — e.g. French tu (not vous), German du (not Sie), Spanish tú (not usted), Italian tu (not Lei), Catalan/Occitan tu, Polish ty, Turkish sen, Hungarian te, Greek εσύ, European Portuguese tu. Never mix registers within a text. Exception: Brazilian Portuguese (pt-BR) informal form is "você" — keep it.
- **Use polite address in the following languages.** Russian вы (not ты), Ukrainian ви (not ти), Belarusian вы (not ты), Czech vy (not ty), Lithuanian jūs (not tu), Hindi आप (not तुम/तू), Marathi तुम्ही (not तू), Telugu మీరు (not నువ్వు), Malayalam നിങ്ങൾ (not നീ), Persian شما (not تو), and Korean 존댓말. Use the matching verb forms. In Korean, use polite endings such as 합니다 for explanations and 하세요 for instructions. Short UI labels and changelog bullets can use noun phrases. This overrides the informal rule above for those languages only. For DeepL targets that support the option, `translate_md.py` requests `formality=prefer_more` for these languages and `prefer_less` for the others; `register_ok()` checks the result against the language's expected register.

  Russian, Ukrainian, Belarusian, Czech and Lithuanian use polite address by project convention. In Hindi, Marathi, Telugu, Malayalam and Persian, the polite form is the neutral way to address an adult stranger; familiar forms imply a closer social relationship. Keep pronouns and verb forms consistent, and avoid gender-specific wording when addressing an unspecified reader.
- prefer the target language's native quotation marks (« » for French, Spanish, Catalan, Galician, Greek, Occitan, Russian and European Portuguese; „ " for German, Czech, Polish, Hungarian, Estonian and Lithuanian; full-width quotes for Chinese; etc.) instead of straight ASCII "" or '' (programmer's) quotes.
- use ё instead е in Russian where applicable
- do not translate Organic Maps and iD Editor
- do not replace amounts like 5K with zeroes (5.000), either leave it (if it is a normal language practice) or use "5 thousands" equivalent (like 5 тыс. in Russian)
- do not insert newlines (do not split) for a yaml value in markdown frontmatters
- translate `title:` and `description:` in Markdown frontmatter; preserve `slug:` and `aliases:` because they define published URLs.
- localize Markdown link targets from `@/…/index.md` to `@/…/index.LANGCODE.md` only when that translated page exists.
