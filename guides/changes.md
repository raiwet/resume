# Cleanup notes: raiwet.ca/resume


## December 23, 2026: dates, and a PDF without the timeline
- Dates (with months) are beside every main job title, on the website and the
  PDF. The timeline is now on the website only.
- Axiom, Terra and SSR each have their own heading instead of sharing one.
- On paper, a company, its job title and its experience are never split
  between pages.
- The PDF shrinks slightly rather than ever running to 3 pages.
- The logo and name line up with the left edge of the content (still centred on
  phones, with the contact details in two columns under them).
- Education looks the same as the jobs.
- Job titles and dates match LinkedIn.
- Any bullet or phrase can be left off the PDF with `print: false`; seven are.
- The bullet before the dates is black, spaced like the ones between company
  names. The dates are the same colour as the line under a Selected Works title.
- Removed the code that drew the timeline on the PDF.

## December 23, 2026: wording and certificates
- Reworded the whole resume to be plainer and shorter. Finished work is in
  past tense; ongoing work is in present tense.
- Core logging from 2018 to 2021 and the MX Deposit conversion are now under
  Junior Geologist (SSR), where they belong.
- The drilling rig jobs are now on the PDF too.
- Added H2S Alive and Geoscientist-in-Training (APEGS). Hid Transportation of
  Dangerous Goods until it's renewed.
- "Programming Languages" is now "Web & Programming", with room for more
  languages and databases. Removed PHP.
- School averages are off the page, kept as `//` notes in `resume.js`.

## December 17, 2026: colours, spacing and page fitting
- Icons, bullets and the Download button are now the lighter logo colour,
  on the website and the PDF. Job titles stay the darker one on the website.
- On the PDF, the usual job title and timeline box colour is now the lighter
  logo colour, with the darker one for alternating roles.
- Company names: more space around the bullets between them, the same on
  both sides.
- Tried keeping Employment History on page 1 by leaving out older roles,
  then decided against it: jobs simply continue on page 2 when needed,
  rather than squeezing or dropping anything.
- The note at the end of the PDF now reads "Please visit
  https://raiwet.ca/resume…", in the darker logo colour.
- Removed the student number from the PSCI 390AH paper's title page (taken
  out of the file, not just covered).
## December 17, 2026 cleanup
- Deleted the five old resume PDFs (2022–2025 and the undated one). Nothing
  linked to them, but they were still public, with your phone number and
  past addresses.
- Removed the phone number from the commented-out contact line in
  `index.html` (it was visible in the page source); it's now a placeholder.
- Deleted unused files: the `assets/font-awesome` folder (14 MB of Pro files),
  `assets/svg/` and the Twitter image. The tab icon, home-screen icon and
  link-preview image now come from the main site, like the colours.
- Logo colours use the shared `fill-logo-1` to `fill-logo-4` classes instead
  of `style=""` on each shape; tidied its indentation.
- `.gitignore` trimmed to the few files a computer might add (it had leftover
  Hugo rules from the blog).

## December 13, 2026 update
- On phones the timeline is back to its original, more compact size.
- Logo colours: icons, job titles, bullets and the Download button use the
  darker logo colour; timeline boxes and scroll bar the lighter one, and
  hovering a job title turns its boxes a deeper shade of the darker colour. White text on coloured boxes
  and the button. Timeline lines match the heading text colour.
- PDF: 10 years in the timeline, smaller text, finer lines; industry rows
  with no work in those years are left out automatically.
- Timeline highlighting only reacts to the job title text, not the whole row.
- Timeline text and boxes slightly larger; Download button roomier.
- The Download button now downloads a ready-made PDF in the day's colours
  instead of opening the print window. GitHub makes all 12 automatically on
  every push (.github/workflows/deploy.yaml). PDFs use the Inter font.
  One-time setup: Settings → Pages → Source: GitHub Actions.
- Page 2 (skills, certificates, etc.) and Selected Works now come from
  `assets/js/resume.js` (`sections` and `selectedWorks`), like the jobs.
  Same content, checked item by item.
- PDF: no browser header/footer (date, URL, page numbers), thinner table lines.
- Timeline labels (SS, Ax, …) are white and slightly bolder, so they're easier to read.
- Contact icons line up with the left edge of the text below.
- Job titles sit on their own line above the description.
- Employment History heading and timeline stay pinned while scrolling through
  the jobs (on computer screens), with the company name pinned under them.
  Hovering a job title in the list highlights its timeline boxes; clicking a box jumps to
  its title. No more alternate colours for roles on screen; the PDF still
  alternates them so roles at the same employer can be told apart.
- PDF: bullets and dots are in the day's colour, like the icons.
- Printing from iPhone/iPad Safari: smaller margins and very slightly smaller
  text there only, to make room for Safari's own header and footer.
- Still prints on 2 pages (also tested with wider fallback fonts).


Nothing looks different: the page was checked against screenshots taken
before the cleanup (phone and desktop, light and dark, two colour schemes),
and the printed version still comes out as the same 4 pages.

## The big one: the Employment History timeline
The grid used to be ~1,000 lines of hand-typed boxes (4 per year for each of
6 industries). It's now built from a short list of jobs in
`assets/js/timeline.js`, one line per job:

    ['mining', '2018Q1', '2021Q2', 'SS', '#mining'],

Add a job by adding a line. New years appear automatically each January.
index.html went from about 1,940 lines to about 910.

## Fixes
- Added `<!DOCTYPE html>`, `lang="en"` and `<meta charset>`.
- The email link was `mailto:michael[at]raiwet.ca`, which doesn't open a
  usable email. It's now `mailto:michael@raiwet.ca` (the address was already
  shown on the page).
- Scripts load with `defer`, so they can't run before the page exists.
  The Download button's scroll check uses the current `scrollY` instead of
  the outdated `pageYOffset`.
- Removed duplicated link-preview tags.

## Tidying
- Uses Font Awesome's minified stylesheets.
- main.css: removed empty rules, unused rules (.download-link,
  .selected-works-item-year-published), duplicates (.company-row,
  .div-table-year-group, a repeated .address-column rule), an outdated
  `-webkit-sticky`, a `vertical-align` that had no effect, a double `;;`,
  and the placeholder "Preamble" comment.
- Logo SVG: removed leftover editor attributes and duplicate ids.
- Decorative icons are hidden from screen readers.

## Round 2
- Download button moved to the bottom right.
- Timeline scroll bar: thin and rounded with no arrows, on the page
  background, in the day's theme colour (brighter in dark mode).
- main.css fully reorganized into 12 numbered sections with a contents list
  at the top, consistent formatting, and comments explaining each part.
  Checked against screenshots: the reorganization alone changes nothing.
- Removed all Twitter/X tags; added og:site_name, og:locale, og:image:alt.
- Fixed ~30 typos and grammar slips (logistics, Lampman, stakeholders,
  operating systems, Saskatchewan, autocorrelation, and more).
- Fixed two HTML bugs in the Tallman and Saskatchewan Geological Survey
  sections: an unclosed list item, and two bullet points run together.

## Round 3: privacy
- Street address replaced with "Regina, SK", now in the right-hand contact
  column so it shows on every screen size (the old address column was hidden
  on smaller screens).
- Phone number commented out, so it's easy to bring back.
- Removed the CSS that only the old address column used.

## Round 4
- One job list: assets/js/resume.js now holds all jobs and education. The
  timeline, the job descriptions and the PDF are all built from it
  (timeline.js is replaced; delete it). See guides/resume.md.
- Role colours alternate automatically within each job.
- The page is now the PDF: a print layout (Letter, 2 pages, always violet on
  white) modelled on your old PDF. The Download button opens Save as PDF.
  Tested to stay at 2 pages even with wider fonts than Mac or Windows use.
- Items from your old PDF added to the web page: Defensive Driving, QGIS,
  HomeLab, ArcGIS Pro / Leapfrog Geo names, and the MS Access → MX Deposit
  database bullet point.
- Certificates: Wilderness First Aid and CPR (expires 2029-05-25) replaces
  First Aid/CPR; Ground Disturbance and H2S Alive hidden (commented out).
- Header: contact columns grouped together on the right instead of spread out.
- High school line reworded: "with a 76.5% average".
- Icons switched to inline SVG (see guides/icons.md in the main site's repo); Google Analytics
  removed.

## Round 5
- The PDF now prints in the light version of the day's colour scheme instead
  of always violet. Dark mode never affects printing.

## Round 6
- The second role colour (timeline boxes and job titles) is now a shade of
  the day's colour instead of a contrasting colour. Needs the updated
  schemes.css from raiwet.ca.
