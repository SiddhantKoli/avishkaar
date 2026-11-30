# FIN-SIGHT

FIN-SIGHT is a local educational web app for examining financial posts. It highlights claims and wording that deserve a closer look, then points to official places for manual checks. It does not provide investment advice or a real/fake verdict.

The interface follows the visitor's system light or dark appearance setting automatically.
The landing crowd uses [Open Peeps](https://openpeeps.com/) illustrations by Pablo Stanley (CC0), stored locally in `public/peeps`. Its motion stops when the visitor requests reduced motion.

## Run locally

Use Node.js 20 or newer.

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` (PowerShell: `Copy-Item .env.example .env.local`). The empty key works in demo mode.
3. Run `npm run dev`.
4. Open [http://localhost:3000](http://localhost:3000).

To enable AI claim extraction and vision transcription, put an OpenAI API key in `.env.local` as `OPENAI_API_KEY=...` and restart the server. `OPENAI_MODEL` defaults to `gpt-4.1-mini` and must support image input for screenshot transcription. Keys are read only in server route handlers.

## Modes and limitations

- With no API key, local rules and Tesseract OCR produce demo analysis of the content you submit. The sample report at `/results/demo` uses an explicitly fictional post.
- With an API key, the server asks OpenAI to transcribe screenshots and extract claims. It runs local OCR first to screen for obvious sensitive text. If that screening finds sensitive text, the image is not sent to OpenAI and the redacted OCR text is used instead.
- URL mode reads public HTML when a site permits it. Instagram, YouTube, WhatsApp, login pages, and scripted pages can fail. The app then asks for pasted text or a screenshot. URL fetches use an eight-second timeout, block private networks, and validate redirects.
- No registry is automatically queried and no general web search is configured. Registry status remains **Could not be verified automatically** when a relevant regulator is identified. Links to official pages support manual checking; they do not verify a post.
- Reports are kept in server memory for 30 minutes. They disappear on server restart. Screenshots are not saved. Obvious card, OTP, and PIN text patterns are redacted before AI text analysis. Automated redaction may miss unusual formats, so do not submit private details.
- The English OCR language file is bundled in `data/ocr`, so screenshot analysis does not need a separate language-data download after installation.
- Real registration verification would require a lawful, maintained official data source or regulator integration, plus record matching, freshness checks, and audit evidence. A claimed registration alone never means endorsement of a post or promised return.
- IRDAI currently links to an official legacy intermediary directory because a current deep lookup could not be confirmed. Its records may be dated. Confirm status directly with IRDAI before relying on them.

## Checks

Run `npm run build`, `npm run lint`, `npm run typecheck`, and `npm test`.

Source modules are in `lib/analysis`, `lib/regulators`, `lib/schemas`, and `lib/privacy`. The report view, check form, and customised Radix components are in `components`.
