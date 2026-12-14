// ─────────────────────────────────────────────
// RESUME CONTENT: work history and education
// ─────────────────────────────────────────────
// Edit this file to update the resume. The Employment History timeline,
// the job descriptions and the printed (PDF) version are all built from it.
//
// ADDING A JOB
//   Copy a whole { … } job block below, paste it where it should appear
//   (newest first), and change the details:
//
//   id         a short name for links, e.g. "acme-mining" (letters and dashes)
//   industry   which timeline row: construction | environmental | government
//              | mining | oil-gas | service   (rows are set in `industries`)
//   print      true = include in the printed / PDF resume, false = website only
//   companies  company names; put [square brackets] around the two letters
//              shown in the timeline boxes, e.g. "[Ax]iom Group Ltd."
//   roles      one block per position, newest first. Titles alternate between
//              the two theme colours automatically.
//     title    the job title
//     when     the quarters worked: "2024Q2" or a range "2024Q2-2025Q1".
//              Q1 = Jan–Mar, Q2 = Apr–Jun, Q3 = Jul–Sep, Q4 = Oct–Dec.
//              Add a list for gaps: ["2017Q2-2017Q3", "2018Q1-2021Q2"].
//              With more than one company, start with its letters:
//              "SS 2018Q1-2021Q2"
//     bullets  each line is one bullet point. To run several phrases
//              together with • between them, put them in [ square brackets ].
//
// Text in "quotes" can contain any characters except a plain " (use ” instead).
// Every entry ends with a comma.

// Timeline rows, top to bottom. print: false hides a row on the PDF.
const industries = [
	{ id: 'construction',  name: 'Construction' },
	{ id: 'environmental', name: 'Environmental' },
	{ id: 'government',    name: 'Government' },
	{ id: 'mining',        name: 'Mining' },
	{ id: 'oil-gas',       name: 'Oil & Gas' },
	{ id: 'service',       name: 'Service', print: false },
];

// Timeline years: the website shows every year from firstYear to now;
// the PDF shows only the most recent printYears.
const firstYear = 2002;
const printYears = 12;

const jobs = [
	{
		id: "saskatchewan-geological-survey",
		industry: "government",
		print: true,
		companies: ["[Sa]skatchewan Geological Survey"],
		roles: [
			{
				title: "Precambrian Research Geologist",
				when: ["2026Q2"],
				bullets: [
					"Coordinate and plan logistics for two reconnaissance till sampling programs in eastern and central Saskatchewan",
					[
						"Administering the Targeted Mineral Exploration Incentive",
						"review application and verification data to ensure work and expenditures are applicable and accurate",
						"provide program updates, statistics and forecasting to upper management",
						"work with the Ministry of Finance and submitters to ensure business and payment information is updated and correct to reduce delays in grant payments",
					],
				],
			},
			{
				title: "Resource Evaluation Geologist",
				when: ["2025Q2-2026Q1"],
				bullets: [
					[
						"Contribute to inter-ministerial land use planning initiatives",
						"provide Saskatchewan Geological Survey responses to Treaty Land Entitlement",
						"contributed extended abstract and presentation to mineral potential assessment workshop hosted by the British Columbia Geological Survey",
					],
					"Administer the Targeted Mineral Exploration Incentive",
				],
			},
			{
				title: "Assessment Geologist",
				when: ["2024Q2-2025Q1"],
				bullets: [
					[
						"Review regulatory mineral assessment reports submitted by industry and work with submitters to correct deficiencies",
						"provide prompt and detailed responses to inquiries from industry and the public",
						"developed multiple tools that dramatically reduce review time by hours to days per report, depending on the report's complexity",
					],
					"Administer the Targeted Mineral Exploration Incentive",
				],
			},
		],
	},
	{
		id: "axiom-terra-ssr",
		industry: "mining",
		print: true,
		companies: ["[Ax]iom Group Ltd.", "[Te]rra Modelling Services Inc.", "[SS]R Mining Inc."],
		roles: [
			{
				title: "Intermediate Geologist",
				when: ["Ax 2023Q2-2024Q1"],
				bullets: [
					[
						"Write logistics reports for two phases of the 2023 drill program",
						"create, maintain, and update the Leapfrog project and QGIS database",
						"review and compile geochemical data for client",
						"perform geochemical analysis on 2023 geochemistry sampling",
						"read, review, and summarize historical assessment reporting",
					],
					[
						"Core logging from January 2018 to December 2021 and from May 2023 to February 2024",
						"duties include core-teching, logging, sampling, writing hole summaries and daily reports, tracking drill holes, marking and surveying collars, lining up drills, preparing sample consignments",
						"exporting and formatting the 2018 Microsoft Access drilling databases into a new standard format used in MX Deposit",
					],
				],
			},
			{
				title: "Junior Geologist",
				when: ["SS 2016Q3", "SS 2017Q2-2017Q3", "SS 2018Q1-2021Q2", "Ax 2021Q3", "Te 2021Q4"],
				bullets: [
					[
						"Hiking and navigating difficult terrain, often in unfavourable weather conditions",
						"prospecting",
						"mapping and taking geological measurements",
						"soil sampling",
						"collecting, organizing, and preparing geochemical samples for analysis",
						"mobilization by ATV, canoe, and boat",
					],
					[
						"Leadership roles and opportunities include supervising the 2019 Lizard Lake camp summer program with over a dozen summer students",
						"supervising co-workers and drilling contractors",
						"providing orientation and instructing various courses to new employees and contractors",
						"co-writing, revising, editing, and formatting the 2020 Fisher Closure Report and 2021 Fisher Camp Emergency Response Plan",
					],
				],
			},
		],
	},
	{
		id: "construction",
		industry: "construction",
		print: false,
		companies: ["[Pr]airie Storm Contracting Ltd.", "[Su]nrise Contracting Ltd."],
		roles: [
			{
				title: "Labourer",
				when: ["Su 2009Q2-2009Q3", "Pr 2015Q2-2015Q3", "Pr 2016Q2-2017Q2", "Pr 2023Q2"],
				bullets: [
					"Assisting the contractor with completing projects within budget and on schedule",
					"Notable projects include building a house in Stoughton, SK, a 74' × 50' shop in Wolseley, SK, and replacing siding and windows on a home in Lampman, SK",
				],
			},
		],
	},
	{
		id: "tallman",
		industry: "oil-gas",
		print: true,
		companies: ["[Ta]llman Geological Consulting Ltd."],
		roles: [
			{
				title: "Geologist",
				when: ["2022Q4-2023Q1"],
				bullets: [
					[
						"Responsible for logging drill core from sonic rig as part of 2023 Winter Drill Program",
						"prepare core for lab analysis",
						"follow a system to minimize quality control issues",
						"time management is a necessity, as drilling sonic core takes less time than logging it and preparing it for shipment to the lab",
					],
					[
						"Discuss any problems that arise with senior geologists, support staff, and site seniors, and ensure they are rectified in a timely, safe, and appropriate manner",
						"ensure rotary rigs begin and complete coring within the correct interval depths, so as not to trespass into deeper formations",
					],
				],
			},
		],
	},
	{
		id: "hemphill",
		industry: "environmental",
		print: true,
		companies: ["[He]mphill Project Management Ltd."],
		roles: [
			{
				title: "Project Technologist",
				when: ["2022Q1-2022Q3"],
				bullets: [
					[
						"Field work included EM surveys, soil sampling, assisting in Phase II drilling, vegetation monitoring, and performing detailed site analyses",
						"office tasks included writing well abandonment reports, spill reports, Phase II reports, Phase III reports and reclamation reports, and communicating with stakeholders",
					],
					[
						"Primary environmental consultant for pipeline spill with work completed between May–August 2022",
						"responsible for collecting and preparing samples for analysis, engaging with stakeholders, arranging and organizing equipment and operators, and writing the associated spill report",
					],
				],
			},
		],
	},
	{
		id: "drilling",
		industry: "oil-gas",
		print: false,
		companies: ["[Ad]vance Drilling Ltd.", "[Al]liance Drilling Ltd.", "[St]ampede Drilling Inc."],
		roles: [
			{
				title: "Floorhand",
				when: ["Ad 2007Q2-2009Q1", "Ad 2009Q3-2009Q4", "Ad 2010Q2-2010Q3", "Ad 2011Q2", "Ad 2012Q2-2012Q3", "Ad 2013Q2-2013Q3", "Al 2014Q2-2014Q3", "St 2017Q3-2017Q4", "Al 2018Q1"],
				bullets: [
					"Responsible for housekeeping and many of the physically demanding tasks involved in the process of drilling a well",
				],
			},
			{
				title: "Motorhand",
				when: ["Ad 2011Q3-2011Q4"],
				bullets: [
					[
						"Assisting crew members with routine tasks",
						"operating a front-end loader",
						"performing equipment maintenance",
					],
				],
			},
		],
	},
	{
		id: "food-service",
		industry: "service",
		print: false,
		companies: ["Save-on-[Fo]ods Ltd.", "Stoughton Meat Market & [Fa]mily Foods Ltd."],
		roles: [
			{
				title: "Deli Clerk",
				when: ["Fo 2016Q1-2016Q2"],
				bullets: [
					"Transferable skills include customer interaction, organization, and inventory management",
				],
			},
			{
				title: "Cashier",
				when: ["Fa 2002Q2-2006Q3"],
				bullets: [
					[
						"Held part-time position throughout high school",
						"responsibilities include customer interaction, housekeeping, assisting meat cutters, and working the register",
					],
				],
			},
		],
	},
	{
		id: "canadian-sub",
		industry: "oil-gas",
		print: false,
		companies: ["[Ca]nadian Sub Service Ltd."],
		roles: [
			{
				title: "Driver",
				when: ["2006Q4-2007Q1"],
				bullets: [
					"Primary responsibilities included driving a tandem wireline truck to location, assembling wireline tools, and managing the wireline spool",
					"on-call for significant periods of time, with limited allowable response times, and often on location over long periods up to or greater than 12 hours",
				],
			},
		],
	},
];

const education = [
	{
		school: "University of Regina",
		credential: "B.Sc in Geology",
		years: "2010–2016",
		print: true,
		bullets: [
			"Graduated with an average of 72.4% in Major in June 2016",
			"Favourite classes include GEOL 429 Glacial & Periglacial Geology, GEOL 472 Petroleum Geology, PSCI 390AH Globalization States & Nations, PHIL 150 Critical Thinking, and GEOL 452 Global Tectonics & Earth History",
		],
	},
	{
		school: "Stoughton Central School",
		credential: "High School Diploma",
		years: "2006",
		print: false,
		bullets: [
			"Graduated from Stoughton Central School in June 2006 with a 76.5% average",
		],
	},
];


// ── Builds the page from the lists above (no need to edit below) ──

(function () {
	const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	const highlight = name => esc(name).replace(/\[(.+?)\]/, '<span class="job-hover-accent-color">$1</span>');
	const code = name => (name.match(/\[(.+?)\]/) || [])[1];
	const quarter = q => Number(q.slice(0, 4)) * 4 + Number(q.slice(5)) - 1;

	const bulletList = bullets => '<ul>' + bullets.map(b => Array.isArray(b)
		? `<li><div class="inline-list"><ul>${b.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></li>`
		: `<li>${esc(b)}</li>`).join('') + '</ul>';

	// Job history
	const history = document.getElementById('job-history');
	if (history) {
		history.insertAdjacentHTML('beforeend', jobs.map(job => {
			const names = job.companies.length > 1
				? `<div class="company-row inline-list"><ul>${job.companies.map(c => `<li class="hover-area">${highlight(c)}</li>`).join('')}</ul></div>`
				: `<div class="company-row"><div class="hover-area">${highlight(job.companies[0])}</div></div>`;
			const roles = job.roles.map((role, i) => `
				<div class="job-row">
					<div class="job-title-column ${i % 2 ? 'job-color-alt' : 'job-color'}">${esc(role.title)}</div>
					<div class="job-description-column normal-list">${bulletList(role.bullets)}</div>
				</div>`).join('');
			return `<div class="job-item${job.print ? '' : ' no-print'}" id="${job.id}">${names}${roles}</div>`;
		}).join(''));
	}

	// Education
	const schools = document.getElementById('education-history');
	if (schools) {
		schools.insertAdjacentHTML('beforeend', education.map(e => `
			<div class="job-item${e.print ? '' : ' no-print'}">
				<div class="company-row">${esc(e.school)}</div>
				<div class="job-row">
					<div class="college-row">
						<div class="college-subrow job-color">${esc(e.credential)}</div>
						<div class="college-subrow">${esc(e.years)}</div>
					</div>
					<div class="job-description-column normal-list">${bulletList(e.bullets)}</div>
				</div>
			</div>`).join(''));
	}

	// Timeline
	const grid = document.getElementById('timeline-grid');
	const headings = document.getElementById('timeline-headings');
	if (!grid || !headings) return;

	const filled = {};
	let lastYear = new Date().getFullYear();
	for (const job of jobs) {
		job.roles.forEach((role, i) => {
			for (const entry of role.when) {
				const parts = entry.trim().split(/\s+/);
				const range = parts.pop();
				const letters = parts[0] || code(job.companies[0]);
				const [from, to = from] = range.split('-');
				lastYear = Math.max(lastYear, Number(to.slice(0, 4)));
				for (let n = quarter(from); n <= quarter(to); n++) {
					filled[job.industry + n] = `<a href="#${job.id}" class="${i % 2 ? 'table-job-alt' : 'table-job'}">${esc(letters)}</a>`;
				}
			}
		});
	}

	const printFrom = lastYear - printYears + 1;
	headings.innerHTML = '<div class="timeline-headings-item"></div>' + industries.map(row =>
		`<div class="timeline-headings-item${row.print === false ? ' no-print' : ''}">${esc(row.name)}</div>`).join('');

	let html = '';
	for (let year = firstYear; year <= lastYear; year++) {
		html += `<div class="div-table-year-group${year < printFrom ? ' no-print' : ''}"><div><div class="div-table-row row-year">${year}</div></div>`;
		for (const row of industries) {
			html += `<div class="div-table-row row-cell${row.print === false ? ' no-print' : ''}">`;
			for (let q = 0; q < 4; q++) html += filled[row.id + (year * 4 + q)] || '<div></div>';
			html += '</div>';
		}
		html += '</div>';
	}
	grid.innerHTML = html;
})();
