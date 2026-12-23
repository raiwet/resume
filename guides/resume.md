# Updating the resume

The web page is the resume. The printed / PDF version comes straight from it,
so there's only one thing to keep up to date.

## Where things live

| To change… | Edit |
|---|---|
| Jobs (timeline + job descriptions) | `assets/js/resume.js`, the `jobs` list |
| Education | `assets/js/resume.js`, the `education` list |
| Timeline rows and first year | top of `assets/js/resume.js` |
| Page 2: skills, volunteering, interests, certificates, software, languages, hobbies, references | `assets/js/resume.js`, the `sections` list |
| Selected Works (website only) | `assets/js/resume.js`, the `selectedWorks` list |
| Contact details in the header | `index.html`, near the top |
| Colours, spacing, print layout | `assets/css/main.css` |

## Adding a job

Open `assets/js/resume.js`. Instructions are at the top of the file. In short:
copy an existing job block, paste it at the top of the `jobs` list (newest
first), and change the details:

    {
        id: "acme-mining",
        industry: "mining",
        print: true,
        companies: ["[Ac]me Mining Ltd."],
        roles: [
            {
                title: "Senior Geologist",
                dates: "Jan 2027 – Dec 2027",
                when: ["2027Q1-2027Q4"],
                bullets: [
                    "One bullet point",
                    [
                        "Several phrases run together",
                        "with dots between them",
                    ],
                ],
            },
        ],
    },

- `dates` is what people read beside the job title, on the website and the PDF.
- `when` sets where the boxes appear on the timeline. `2027Q1` is Jan–Mar
  2027, and `2027Q1-2027Q4` is the whole year.
- A new role at an existing employer: add a new `{ title … }` block at the top
  of that job's `roles`. The timeline links its boxes to the title for you.
- `print: false` keeps a job on the website but off the PDF. It works on one
  bullet or phrase too: `{ text: "Ran the pump", print: false }`. Don't use it
  on the first phrase of a group, since that one has the capital letter.

## Page 2 sections

Each box on page 2 is one block in the `sections` list in
`assets/js/resume.js`, in the order it appears (top to bottom) in its column:

    {
        column: "right",          // "left" or "right"
        title: "Certificates",
        icon: "address-card",     // any icon from the icons list in the file
        style: "inline",          // "bullets", "inline" (• between) or "text"
        items: [
            "Common Safety Orientation",
            { text: "Wilderness First Aid and CPR", note: "Expires: 2029-05-25" },
            // "Ground Disturbance",  // hidden: turn back on once renewed
        ],
    },

- **Add an item:** add a line in "quotes" with a comma after it.
- **Hover note** (like an expiry date): write it as `{ text: "…", note: "…" }`.
- **Hide without deleting:** put `//` at the start of the line.
- **New section:** copy a whole block, change the title, icon and items. To
  move a section, cut and paste its block.
- After adding a lot, make a test PDF to check it still fits on 2 pages.

## Selected Works

One block per work in `selectedWorks` (newest first). Put the PDF in
`assets/pdf/selected-works/…` and point `file` at it:

    {
        year: "2016",
        title: "Subglacial Lakes",
        file: "assets/pdf/selected-works/posters/geol-429.pdf",
        type: "Academic poster",
        course: "GEOL 429: Glacial & Periglacial Geology",
        summary: `A short paragraph. Backticks let you use "quotes" and apostrophes.`,
    },

Selected Works only appears on the website, never on the PDF.

## Employment History on screen

On a computer screen (at least 701 px wide and 760 px tall), the heading and
timeline stay pinned to the top while you scroll through the jobs, and each
company name stays pinned just under it (with a thin line below) while you're
within that company. Hovering over a job title's text in the list highlights that
role's boxes on the timeline (they turn a deeper shade of the darker logo colour). Clicking a box jumps to its job title, just below the
pinned company name. Phones and the PDF show it all normally.

## The PDF (made for you)

The **Download** button gives a ready-made PDF in the day's colour scheme.
You don't make it: every time you push a change, GitHub opens the resume in
a headless Chrome, saves one PDF per scheme (12, about 60 KB each) and
publishes them with the site. It takes about 2 minutes after you push; watch
it under the repo's **Actions** tab. Whatever the scheme, it downloads as
"Michael Raiwet Resume.pdf". The button's second line shows the date the
PDFs were last made ("PDF · 2026-12-15").

- **One-time setup:** repo **Settings → Pages → Source: GitHub Actions**
  (same as dischorus). Until then the site keeps publishing the old way and
  the Download button won't find the PDFs.
- **Changed the colour schemes on the main site?** Upload the main site
  first, then in this repo go to **Actions → Deploy resume and PDFs → Run
  workflow**, so the PDFs pick up the new colours.
- **PDF too long?** If any PDF comes out at more than 2 pages it's still
  published, but the run shows a yellow warning and GitHub emails you. Trim
  a little text (see below).
- **If a run fails,** GitHub emails you and the site keeps the last good
  version, PDFs included.
- The PDFs use the free Inter font (in `assets/fonts`) so they're identical
  every time. The web page itself keeps the device's own font.
- The files: `.github/workflows/deploy.yaml` (the steps) and
  `.github/scripts/make-pdfs.mjs` (saves the PDFs). You shouldn't need to
  touch either.
- Old PDFs aren't kept on the site: they had your phone number and past
  addresses. Keep any you want for your records on your own computer.

What's on the PDF:

- It's laid out for **Letter** paper and prints on white in the light version
  of the scheme.
- The timeline is left out. The dates are beside each job title instead, so
  people and job sites that autofill from a PDF can read them.
- Old jobs marked `print: false`, Instagram, the Selected Works and the
  Download button are left out. LinkedIn and GitHub print as their addresses.
- Edge, Chrome and Firefox leave off their date/URL header and page-number
  footer automatically.
- Anyone can still press Ctrl+P on the page to print it themselves; that
  still works, but the Download button is the reliable copy.
- Phone and street address aren't on the page. For applications, add them in
  your email or cover letter.

## How the PDF fits its pages

Page 1 starts with Employment History. When the jobs don't
all fit on page 1, the rest continue on page 2, followed by Education and the
other sections. A job is never split between pages.

## Colours on the PDF

Job titles and the note at the end are the darker logo colour. Icons and
bullets are the lighter one.

## If the PDF ever runs to 3 pages

It shouldn't: if the text doesn't fit, GitHub shrinks the page a little (down to
90%) until it does. The run's log in the Actions tab shows the size it used.
Below 100% means it's time to trim. As the resume grows,
in order of preference:

1. Set `print: false` on an older job in `resume.js`.
2. Set `print: false` on some bullets or phrases, or shorten them.
3. Make the print text slightly smaller: in `assets/css/main.css`,
   section 12 (Printing), change `font-size: 8.4pt` to `8.2pt`.
