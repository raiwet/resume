# Updating the resume

The web page is the resume. The printed / PDF version comes straight from it,
so there's only one thing to keep up to date.

## Where things live

| To change… | Edit |
|---|---|
| Jobs (timeline + job descriptions) | `assets/js/resume.js`, the `jobs` list |
| Education | `assets/js/resume.js`, the `education` list |
| Timeline rows, first year, years shown on the PDF | top of `assets/js/resume.js` |
| Skills, volunteering, interests, certificates, software, hobbies | `index.html` |
| Contact details in the header | `index.html`, near the top |
| Selected Works (website only) | `index.html`, near the bottom |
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

- `when` sets where the boxes appear on the timeline. `2027Q1` is Jan–Mar
  2027, and `2027Q1-2027Q4` is the whole year.
- A new role at an existing employer: add a new `{ title … }` block at the top
  of that job's `roles`. The two colours alternate automatically.
- `print: false` keeps a job on the website but off the PDF.

## Adding or removing a certificate

In `index.html`, find the Certificates list and add a line in alphabetical order:

    <li>Certificate Name</li>

To show an expiry date when someone hovers over it:
`<li title="Expires: 2029-05-25">Wilderness First Aid and CPR</li>`.

To hide one without deleting it, wrap it in `<!-- … -->`, like H2S Alive and
Ground Disturbance are now.

## Making the PDF

Open raiwet.ca/resume, then either click **Download** (bottom right, appears
after scrolling) or press Cmd+P / Ctrl+P. Choose **Save as PDF**.

- It's laid out for **Letter** paper and prints on white in the light version
  of the day's colour scheme. To get a particular scheme, open
  raiwet.ca/resume/?scheme=violet (or any scheme name) before saving.
- The timeline shows the most recent 12 years and leaves out the Service row.
- Old jobs marked `print: false`, Instagram, the Selected Works and the
  Download button are left out. LinkedIn and GitHub print as their addresses.
- Phone and street address aren't on the page. For applications, add them in
  your email or cover letter.

## If the PDF ever runs to 3 pages

The layout is tested to fit 2 pages with room to spare. As the resume grows,
in order of preference:

1. Set `print: false` on an older job in `resume.js`.
2. Shorten some bullet points.
3. Show fewer years on the PDF timeline: lower `printYears` at the top of
   `resume.js`.
4. Make the print text slightly smaller: in `assets/css/main.css`,
   section 12 (Printing), change `font-size: 8.4pt` to `8.2pt`.
