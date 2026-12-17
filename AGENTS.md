# Rules for agents editing this site

This is a website for an addiction treatment center. Accuracy matters more than polish.

## Content rules
- Never invent clinical facts, hours, licenses, staff, statistics, or outcomes. Use only what Yonder Behavioral Health has confirmed (the Google Drive "Core and Archive" docs and the staff bios doc).
- Never write quotes for real people. The one real testimonial-style line that exists (Jordan Davis's staff quote) is already in her bio file — don't invent others.
- Plain words, short sentences, written for someone who is scared and reading on a phone.
- No hype, no "it's not X, it's Y" sentences.
- Medical claims (ASAM levels of care, MAT medications, therapy modalities) need to trace back to a source doc — don't extrapolate new clinical detail.

## Page format (program/treatment/therapy pages)
`src/content/programs/<slug>.mdx`. Frontmatter fields are defined in `src/content.config.ts`.
The real URL comes from the entry's `url` field, not the file path — set it to match the
original site's structure (see README). Widgets you can use in the body:

```mdx
<Callout tone="note" title="Title">Text</Callout>
<CallBox title="Title" text="Text" />
<Steps items={[{"title":"Step","text":"What happens"}]} />
```

## Links
- Internal links always end with `/`, e.g. `/treatment/alcohol/`.
- A link to a page not yet rebuilt (Blog, Privacy Policy) should be listed in
  `scripts/legacy-paths.txt` so `npm run check` doesn't flag it as broken.
- Run `npm run check` after every change. It must pass before anything is published.

## Phone / address / socials
Never hardcode these — pull from `src/data/settings.yaml` via `getSettings()`
in `src/lib/data.ts`, so a single change propagates everywhere.
