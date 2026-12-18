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
//   roles      one block per position, newest first. Hovering a title on the
//              website highlights that role's boxes on the timeline.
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
const printYears = 10;

const jobs = [
	{
		id: "saskatchewan-geological-survey",
		industry: "government",
		print: true,
		companies: ["[Sa]skatchewan Geological Survey"],
		roles: [
			{
				title: "Precambrian Research Geologist",
				when: ["2026Q2-2026Q4"],
				bullets: [
					[
						"Coordinate, plan logistics and execute two reconnaissance till sampling programs in western and central Saskatchewan",
						"present results of till sampling programs at the 2026 Saskatchewan Geological Exchange conference",
					],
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


// ─────────────────────────────────────────────
// PAGE 2: the two columns under Education History
// ─────────────────────────────────────────────
// Each section:
//   column     "left" or "right"
//   title      the heading
//   icon       an icon name from the `icons` list near the bottom of this file
//   style      "bullets" = one bullet point per item
//              "inline"  = items run together with • between them
//              "text"    = plain sentences
//   printNote  optional: a line that only appears on the PDF
//   items      one per line, in "quotes". For a hover note (like an expiry
//              date) or to leave an item off the PDF, write it as
//              { text: "Wilderness First Aid and CPR", note: "Expires: 2029-05-25" }
//              { text: "Something", print: false }
//              Put // at the start of a line to hide it without deleting it.
// A whole section can also have print: false.

const sections = [
	{
		column: "left",
		title: "Transferable Skills",
		icon: "puzzle-piece",
		style: "bullets",
		items: [
			"Working with various tools and power tools",
			"Operating heavy equipment, such as front-end loaders",
			"Responsible, pragmatic, organized, efficient, and well-prepared",
			"Beyond proficient in Linux, macOS, and Windows operating systems",
			"Navigating with compasses and GPS devices",
			"Working with difficult people",
			"Using critical thinking to make decisions and solve problems",
		],
	},
	{
		column: "left",
		title: "Volunteer Experience",
		icon: "hand",
		style: "bullets",
		items: [
			"Member of the Occupational Health and Safety Committee for SSR Mining Inc. from March 2019 to June 2021",
			"Assisted in audio and lighting responsibilities for a three-week run of a local town play in the fall of 2016",
			"Member of the Stoughton Volunteer Fire Department from June 2016 to January 2020",
		],
	},
	{
		column: "left",
		title: "Interests",
		icon: "heart",
		style: "bullets",
		items: [
			"Music is an integral part of my life, and is something that I am sincerely passionate about. Whether that be my ever growing music collection, attending live events, or picking away at my guitars or banjo, I try to incorporate music into my life as often as possible.",
			"I am deeply interested in our world. I enjoy reading about new technology trends, scientific discoveries, politics and current affairs. I am also an active user of podcasts and audiobooks",
			"I maintain the belief that education does not end in the classroom. Personal growth is a major priority for me. I try to spend a considerable portion of my spare time using online resources, such as Brilliant, Udemy, Coursera, Duolingo, etc., developing and learning new skills, such as writing, programming, computer science, new languages, etc.",
		],
	},
	{
		column: "right",
		title: "Certificates",
		icon: "address-card",
		style: "inline",
		items: [
			"Common Safety Orientation",
			"Defensive Driving",
			// { text: "Ground Disturbance for Supervisors and Workers", note: "Expired: 2025-01-25" },
			"Helicopter Safety Rescue Awareness",
			"Hoist and Rigging Safety",
			// { text: "H2S Alive", note: "Expired: 2025-09-22" },  // Turn back on once renewed
			"Leapfrog Advanced",
			"Leapfrog Fundamentals",
			"Pleasure Craft Operator",
			"Snowmobile Safety",
			"Supervisor Training",
			"Transportation of Dangerous Goods",
			"WHMIS",
			{ text: "Wilderness First Aid and CPR", note: "Expires: 2029-05-25" },
		],
	},
	{
		column: "right",
		title: "Software",
		icon: "arrow-pointer",
		style: "inline",
		items: [
			"Adobe Photoshop",
			"Affinity Designer",
			"Affinity Photo",
			"ESRI ArcGIS Pro",
			"GarageBand",
			"Seequent Leapfrog Geo",
			"Microsoft Excel",
			"Microsoft PowerPoint",
			"Microsoft Word",
			"MX Deposit",
			"QGIS",
			"Sketch",
			"Surfer",
			"Xcode",
		],
	},
	{
		column: "right",
		title: "Programming Languages",
		icon: "computer-classic",
		style: "inline",
		items: [
			"CSS",
			"HTML",
			"PHP",
		],
	},
	{
		column: "right",
		title: "Hobbies",
		icon: "camera",
		style: "inline",
		items: [
			"Banjo",
			"Camping",
			"Canoeing",
			"Guitar",
			"Hiking",
			"HomeLab",
			"Journalling",
			"Kayaking",
			"Photography",
			"Reading",
			"Web Development",
			"Woodworking",
		],
	},
	{
		column: "right",
		title: "References",
		icon: "thumbs-up",
		style: "text",
		printNote: "Please visit https://raiwet.ca/resume to view my complete employment history and download example university reports, posters, presentations, etc.",
		items: [
			"References are available upon request.",
		],
	},
];


// ─────────────────────────────────────────────
// SELECTED WORKS (website only, newest first)
// ─────────────────────────────────────────────
//   file     the PDF in assets/pdf/selected-works/…
//   type     e.g. "Academic poster", "Report"
//   course   shown in italics after "for", e.g. "GEOL 429: …"
//   summary  between `backticks`; a blank line starts a new paragraph

const selectedWorks = [
	{
		year: "2016",
		title: "Subglacial Lakes",
		file: "assets/pdf/selected-works/posters/geol-429.pdf",
		type: "Academic poster",
		course: "GEOL 429: Glacial & Periglacial Geology",
		summary: `Subglacial lakes are important components related to ice sheets and have likely played important roles in shaping past environments, especially as the result of sudden catastrophic drainage. Herein, brief summaries are given to describe this phenomenon. Evidence for subglacial lakes from prior glaciation periods is examined and accounts for subglacial lakes that have actively been researched in Antarctica and Greenland are observed.`,
	},
	{
		year: "2016",
		title: "The Isua Supracrustal Belt of Southwestern Greenland",
		file: "assets/pdf/selected-works/presentations/geol-452.pdf",
		type: "Term presentation",
		course: "GEOL 452: Global Tectonics & Earth History",
		summary: `The Isua Supracrustal Belt (ISB) located in southwestern Greenland is an Archaean aged (3900–3800 My) greenstone belt and occurs within the Isukasia terrane in the North Atlantic Craton (Henriksen et al., 2009; Rink and Thompson, 2015). It is a well-preserved and relatively undeformed region that is largely comprised of metavolcanic amphibolites from island arc tholeiite and picrite protoliths, as well as smaller amounts of clastic and chemical sediments that include quartz-magnetite banded iron formation, metachert, dolomites, and rare felsic schists and pelites of volcanic-sedimentary origin. The ISB is a geologically important region that has been studied extensively due in part to the presence of relatively well-preserved primary Eoarchean igneous and sedimentary structures, the possibility of finding early traces of life and because of evidence suggesting that its formation was attributable to horizontal plate tectonics.`,
	},
	{
		year: "2015",
		title: "Oil From Coal: The Search for Energy Independence in Nazi Germany",
		file: "assets/pdf/selected-works/posters/geol-472.pdf",
		type: "Scientific poster",
		course: "GEOL 472: Petroleum Geology",
		summary: `As the need for petroleum products steadily increased during the onset of the twentieth century, access to petroleum reserves became strategically important for all nations. This presented a problem for Germany, a country that during the time had become known for its increasingly more isolationist policies, because Germany has limited domestic petroleum resources. In turn, Germany began investing in alternative forms of energy to adjust for inadequacies in its energy sector, that ultimately resulted in the development of coal hydrogenation processes. These processes became even more essential during WWII, when access to foreign oil became heavily restricted.`,
	},
	{
		year: "2015",
		title: "Lithological, Structural and Metamorphic Analysis for Study Area №10 Southeast of Creighton, Saskatchewan",
		file: "assets/pdf/selected-works/reports/geol-496.pdf",
		type: "Report",
		course: "GEOL 496: Field Techniques II",
		summary: `A relatively small section (~5.7-1 × 10 km2) of the Amisk Group located southeast of Creighton, Saskatchewan was analyzed and later mapped over a period of three days in September, 2015. In total twenty-eight stations were examined for lithological, structural, metamorphic and economic geological data. As a result, six supracrustal units and two intrusive units were interpreted with many stations showing relationships between structural faulting and shearing. Potential economically valuable minerals may be associated with rhyolitic volcanics and volcaniclastics located in the west of the study area.`,
	},
	{
		year: "2015",
		title: "Hospital Distribution Analysis Comparing Canada and Saskatchewan",
		file: "assets/pdf/selected-works/reports/geog-203.pdf",
		type: "Term project",
		course: "GEOG 203: Introduction to GIS",
		summary: `This report looks at population, hospital and health region data for Saskatchewan and Canada. The data was derived from database files and ArcMap shape files containing valuable information such as tables, polygonal shapes and coordinates relating the information. These files were provided to complete the project. The data related to hospital locations in Canada is from DMTI Spatial. All other data is from Statistics Canada's 2006 Canadian Census. In total, three maps were produced, two spatial autocorrelation reports were performed, two average nearest neighbour reports were performed and two multi-distance spatial cluster analyses were performed. Additionally, statistical information was gathered calculating the minimum values, maximum values, counts, means and standard deviations for hospitals per 10,000 persons and populations in health regions. Essentially each of these products represents information for Canada as a whole and Saskatchewan in isolation.`,
	},
	{
		year: "2015",
		title: "Examination of the Sanidinite Facies with Examples from Localities in Iran, Turkey and North America",
		file: "assets/pdf/selected-works/reports/geol-315.pdf",
		type: "Research paper",
		course: "GEOL 315: Metamorphic Petrology",
		summary: `The sanidinite metamorphic facies is associated with very high temperature and low pressure conditions. They are most typically found in contact aureoles near surface, although relative to other metamorphic rocks, sanidinite facies are not volumetrically abundant. It is because of these reasons and more that they are not often discussed in petrologic textbooks and when discussed in studies, they are only briefly discussed. In this report, the sanidinite facies is discussed in detail regarding its history, occurrence and its common mineral assemblages. Three case studies that were shown to involve rocks that experienced conditions of the sanidinite facies are discussed herein.`,
	},
	{
		year: "2015",
		title: "Lithologic and Stratigraphic Analysis of the Frenchman Formation in the Chambery Coulee, Southeast of Eastend, Saskatchewan, Canada",
		file: "assets/pdf/selected-works/reports/geol-396.pdf",
		type: "Report",
		course: "GEOL 396: Field Techniques I",
		summary: `The Frenchman Formation in the Chambery Coulee is predominantly composed of two lithostratigraphic units: a sand-dominated unit and a clay-dominated unit. These repeating units are found throughout the valley. Five vertical transects were performed between May 15–16, 2015. The features, textures and structures of the strata were described and subsequently correlated on a cross-section. The clay-dominated sedimentary units are far more frequent in the section of the valley studied. This is believed to be related to a relatively low energy depositional environment. Thereby, sand-dominated units indicate periods of higher energy due to fluvial activity and/or infrequent high energy events in the floodplain.`,
	},
	{
		year: "2015",
		title: "Stratigraphic Analysis of the Mississippian Middle Carbonate–Evaporite Cycles, Steelman Bienfait Area, Southeastern Saskatchewan, Canada",
		file: "assets/pdf/selected-works/reports/geol-340.pdf",
		type: "Term project",
		course: "GEOL 340: Stratigraphy",
		summary: `Lithostratigraphic and sequence stratigraphic analyses were performed on data collected from four wells located in the Steelman Bienfait area in southeastern Saskatchewan, Canada. Lithologic units are separated into three distinct facies: Mudstone Facies (MS), Dolostone Facies (DF) and Evaporite Facies (EV). Related to these facies, the lithostratigraphic units were correlated to a cross-section which used the top of the Midale Beds as the datum. A sequence stratigraphy model seems to better correlate the depositional history of the shallow depositional ramp. In shallow depositional ramp settings, small fluctuations in eustasy will lead to a significant response in what types of sediment will be deposited. Portions of oxidation staining and abundant evaporite minerals are indicative of subaerial exposure and thus represent periods of non-deposition and/or unconformity boundaries. If the overlying vertical profile shifts to deeper marine facies, this point becomes more clear.`,
	},
	{
		year: "2014",
		title: "Examining Globalization's Role on Climate Change and the Environment",
		file: "assets/pdf/selected-works/reports/psci-390ah.pdf",
		type: "Research paper",
		course: "PSCI 390AH: Globalization States & Nations",
		summary: `Globalization, which can be considered as the growing interdependence between separate states, has taken many forms over history. Whether discussing the establishment of the Silk Route, which occurred some millennia ago, or the more recent discovery of America, globalization connects different regions in various forms such as trade, communications and commerce. More recently, advents such as shipping containers and the internet have allowed globalization to spread faster and further than before thought possible, allowing consumer products to travel greater distances in much shorter periods of time and communications to travel virtually instantaneously. Corporations can now smoothly operate their businesses from separate sides of the globe and executives can spend their entire careers without ever stepping onto an assembly line or warehouse. As well as businesses, products too have been globalized, as raw materials can be mined, processed and manufactured all in separate continents. Globalization is rarely considered solely good, and negative aspects, such as development issues, are important in any discussion when dealing with the expansion and integration of markets. A larger, more foundational negative issue, one that affects all parties equally, is the concern of environmental degradation and climate change. Climate science, which is sometimes speculative in nature, has become quite polarizing over the last few decades. This essay investigates globalization's function in environmental issues and attempts to raise some of the solutions that have been proposed to address climate change.`,
	},
];


// ── Builds the page from the lists above (no need to edit below) ──

(function () {
	// Icons for the page-2 section headings (inline SVGs from Font Awesome, see
	// guides/icons.md in the main site's repo). Add one here, then use its name in a section.
	const icons = {
		"puzzle-piece": '<svg aria-hidden="true" class="fa fa-puzzle-piece" viewbox="0 0 512 512"><path d="M192 105Q191 91 179 82Q161 68 160 48Q161 28 179 14Q197 1 224 0Q251 1 269 14Q287 28 288 48Q287 68 269 82Q257 91 256 105Q258 126 279 128H336Q356 129 370 142Q383 156 384 176V233Q386 254 407 256Q421 255 430 243Q444 225 464 224Q484 225 498 243Q511 261 512 288Q511 315 498 333Q484 351 464 352Q444 351 430 333Q421 321 407 320Q386 322 384 343V464Q383 484 370 498Q356 511 336 512H279Q258 510 256 489Q257 475 269 466Q287 452 288 432Q287 412 269 398Q251 385 224 384Q197 385 179 398Q161 412 160 432Q161 452 179 466Q191 475 192 489Q190 510 169 512H48Q28 511 14 498Q1 484 0 464V343Q2 322 23 320Q37 321 46 333Q60 351 80 352Q100 351 114 333Q127 315 128 288Q127 261 114 243Q100 225 80 224Q60 225 46 243Q37 255 23 256Q2 254 0 233V176Q1 156 14 142Q28 129 48 128H169Q190 126 192 105Z"></path></svg>',
		"hand": '<svg aria-hidden="true" class="fa fa-hand" viewbox="0 0 512 512"><path d="M288 32Q288 18 279 9Q270 0 256 0Q242 0 233 9Q224 18 224 32V240Q223 255 208 256Q193 255 192 240V64Q192 50 183 41Q174 32 160 32Q146 32 137 41Q128 50 128 64V336Q128 338 128 341L68 283Q55 272 39 272Q23 272 11 284Q0 297 0 313Q0 329 12 341L125 448Q192 511 285 512H304Q379 510 428 460Q478 411 480 336V128Q480 114 471 105Q462 96 448 96Q434 96 425 105Q416 114 416 128V240Q415 255 400 256Q385 255 384 240V64Q384 50 375 41Q366 32 352 32Q338 32 329 41Q320 50 320 64V240Q319 255 304 256Q289 255 288 240V32Z"></path></svg>',
		"heart": '<svg aria-hidden="true" class="fa fa-heart" viewbox="0 0 512 512"><path d="M48 300 228 469Q240 480 256 480Q272 480 284 469L464 300Q511 256 512 191V185Q511 131 478 93Q445 54 393 44Q358 39 325 49Q293 59 268 84L256 96L244 84Q219 59 187 49Q154 39 119 44Q67 54 34 93Q1 131 0 185V191Q1 256 48 300Z"></path></svg>',
		"address-card": '<svg aria-hidden="true" class="fa fa-address-card" viewbox="0 0 576 512"><path d="M64 32Q37 33 19 51Q1 69 0 96V416Q1 443 19 461Q37 479 64 480H512Q539 479 557 461Q575 443 576 416V96Q575 69 557 51Q539 33 512 32H64ZM144 288H208Q242 289 265 311Q287 334 288 368Q287 383 272 384H80Q65 383 64 368Q65 334 87 311Q110 289 144 288ZM112 192Q113 156 144 137Q176 119 208 137Q239 156 240 192Q239 228 208 247Q176 265 144 247Q113 228 112 192ZM368 160H496Q511 161 512 176Q511 191 496 192H368Q353 191 352 176Q353 161 368 160ZM368 224H496Q511 225 512 240Q511 255 496 256H368Q353 255 352 240Q353 225 368 224ZM368 288H496Q511 289 512 304Q511 319 496 320H368Q353 319 352 304Q353 289 368 288Z"></path></svg>',
		"arrow-pointer": '<svg aria-hidden="true" class="fa fa-arrow-pointer" viewbox="0 0 320 512"><path d="M0 55V426Q2 446 22 448Q32 448 39 441L121 346L179 462Q186 474 198 478Q210 482 222 477Q234 470 238 458Q242 446 236 434L180 320H298Q318 318 320 298Q320 288 313 281L39 38Q32 32 23 32Q2 34 0 55Z"></path></svg>',
		"computer-classic": '<svg aria-hidden="true" class="fa fa-computer-classic" viewbox="0 0 448 512"><path d="M0 48Q1 28 14 14Q28 1 48 0H400Q420 1 434 14Q447 28 448 48V368Q447 388 434 402Q420 415 400 416H48Q28 415 14 402Q1 388 0 368V48ZM32 480V448H416V480Q416 494 407 503Q398 512 384 512H64Q50 512 41 503Q32 494 32 480ZM96 64Q82 64 73 73Q64 82 64 96V224Q64 238 73 247Q82 256 96 256H352Q366 256 375 247Q384 238 384 224V96Q384 82 375 73Q366 64 352 64H96ZM80 360Q102 358 104 336Q102 314 80 312Q58 314 56 336Q58 358 80 360ZM224 336Q225 351 240 352H368Q383 351 384 336Q383 321 368 320H240Q225 321 224 336Z"></path></svg>',
		"camera": '<svg aria-hidden="true" class="fa fa-camera" viewbox="0 0 512 512"><path d="M149 65 139 96H64Q37 97 19 115Q1 133 0 160V416Q1 443 19 461Q37 479 64 480H448Q475 479 493 461Q511 443 512 416V160Q511 133 493 115Q475 97 448 96H373L363 65Q351 34 317 32H195Q161 34 149 65ZM256 192Q282 192 304 205Q326 218 339 240Q352 263 352 288Q352 313 339 336Q326 358 304 371Q282 384 256 384Q230 384 208 371Q186 358 173 336Q160 313 160 288Q160 263 173 240Q186 218 208 205Q230 192 256 192Z"></path></svg>',
		"thumbs-up": '<svg aria-hidden="true" class="fa fa-thumbs-up" viewbox="0 0 512 512"><path d="M313 33Q333 37 344 53Q355 69 351 89L349 101Q341 141 320 176H464Q484 177 498 190Q511 204 512 224Q511 253 486 267Q503 281 504 304Q504 322 493 335Q482 348 465 351Q472 362 472 376Q470 410 439 422Q440 427 440 432Q439 452 426 466Q412 479 392 480H295Q265 480 241 464L203 438Q161 409 160 358V320V272V247Q161 201 196 172L203 166Q244 133 255 82L257 71Q261 51 277 40Q293 29 313 33ZM32 192H96Q110 192 119 201Q128 210 128 224V448Q128 462 119 471Q110 480 96 480H32Q18 480 9 471Q0 462 0 448V224Q0 210 9 201Q18 192 32 192Z"></path></svg>',
		"memo": '<svg aria-hidden="true" class="fa fa-memo" viewbox="0 0 384 512"><path d="M0 64Q1 37 19 19Q37 1 64 0H320Q347 1 365 19Q383 37 384 64V448Q383 475 365 493Q347 511 320 512H64Q37 511 19 493Q1 475 0 448V64ZM64 144Q65 159 80 160H304Q319 159 320 144Q319 129 304 128H80Q65 129 64 144ZM80 224Q65 225 64 240Q65 255 80 256H304Q319 255 320 240Q319 225 304 224H80ZM80 320Q65 321 64 336Q65 351 80 352H208Q223 351 224 336Q223 321 208 320H80Z"></path></svg>',
	};

	const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	const highlight = name => esc(name).replace(/\[(.+?)\]/, '<span class="job-hover-accent-color">$1</span>');
	const code = name => (name.match(/\[(.+?)\]/) || [])[1];
	const quarter = q => Number(q.slice(0, 4)) * 4 + Number(q.slice(5)) - 1;
	// A role's "when" entries split into company letters and quarters
	const whenParts = (entry, job) => {
		const parts = entry.trim().split(/\s+/);
		const range = parts.pop();
		const [from, to = from] = range.split('-');
		return { letters: parts[0] || code(job.companies[0]), from, to };
	};
	const roleEnd = role => Math.max(...role.when.map(w => quarter(whenParts(w, { companies: [''] }).to)));
	const roleCodes = (role, job) => [...new Set(role.when.map(w => whenParts(w, job).letters))];

	const bulletList = bullets => '<ul>' + bullets.map(b => Array.isArray(b)
		? `<li><div class="inline-list"><ul>${b.map(p => `<li>${esc(p)}</li>`).join(' ')}</ul></div></li>`
		: `<li>${esc(b)}</li>`).join('') + '</ul>';

	// Job history
	const history = document.getElementById('job-history');
	if (history) {
		history.insertAdjacentHTML('beforeend', jobs.map(job => {
			const names = job.companies.length > 1
				? `<div class="company-row inline-list"><ul>${job.companies.map(c => `<li class="hover-area" data-code="${esc(code(c))}">${highlight(c)}</li>`).join('')}</ul></div>`
				: `<div class="company-row"><div class="hover-area">${highlight(job.companies[0])}</div></div>`;
			const roles = job.roles.map((role, i) => `
				<div class="job-row" id="${job.id}-${i + 1}" data-end="${roleEnd(role)}" data-codes="${esc(roleCodes(role, job).join(' '))}">
					<div class="job-title-column job-color${i % 2 ? ' role-alt' : ''}" data-role="${job.id}-${i + 1}"><span class="role-title">${esc(role.title)}</span></div>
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

	// Page 2 columns
	const sectionHTML = sec => {
		const item = it => typeof it === 'string' ? { text: it } : it;
		let body;
		if (sec.style === 'text') {
			body = `<div class="column-item-content">${sec.items.map(it => esc(item(it).text)).join(' ')}</div>`;
		} else {
			const lis = sec.items.map(item).map(it =>
				`<li${it.note ? ` title="${esc(it.note)}"` : ''}${it.print === false ? ' class="no-print"' : ''}>${esc(it.text)}</li>`).join(' ');  // spaces let inline lists wrap
			body = sec.style === 'inline'
				? `<div class="column-item-content inline-list"><ul>${lis}</ul></div>`
				: `<div class="column-item-content normal-list"><ul>${lis}</ul></div>`;
		}
		return `
			<div class="left-column-item${sec.print === false ? ' no-print' : ''}">
				<div class="icon-heading">
					<div class="icon">${icons[sec.icon] || ''}</div>
					<div class="icon-heading-heading">${esc(sec.title)}</div>
				</div>
				${body}
				${sec.printNote ? `<div class="print-only print-note">${esc(sec.printNote)}</div>` : ''}
			</div>`;
	};
	for (const column of ['left', 'right']) {
		const el = document.getElementById(column + '-column');
		if (el) el.innerHTML = sections.filter(sec => sec.column === column).map(sectionHTML).join('');
	}

	// Selected Works
	const works = document.getElementById('selected-works');
	if (works) {
		works.insertAdjacentHTML('beforeend', selectedWorks.map(w => `
			<div class="selected-works-item">
				<div class="selected-works-item-heading">
					<div class="selected-works-item-title">${w.file ? `<a href="${esc(w.file)}" target="_blank">${esc(w.title)}</a>` : esc(w.title)}</div>
					<div class="selected-works-item-published-year">${esc(w.year)}</div>
				</div>
				<div class="selected-works-item-subtitle">${esc(w.type)}${w.course ? ` for <em>${esc(w.course)}</em>` : ''}</div>
				<div class="selected-works-item-summary">${String(w.summary).trim().split(/\n\s*\n/).map(par => `<p>${esc(par.trim())}</p>`).join('')}</div>
			</div>`).join(''));
	}

	// PDF only: Employment History stays on page 1. If the last printed job
	// doesn't fit, the oldest printed role (by its most recent date) is left
	// out, and so on until it fits. A company whose roles are all left out goes
	// too, and a shared company line drops names only those roles used. Jobs
	// with print: false (like construction) never take part, so they can't push
	// anything out. .github/scripts/make-pdfs.mjs calls this while laying the
	// page out for print; it returns the titles it left out.
	window.fitPrintHistory = () => {
		const left = [];
		if (!history) return left;
		const container = document.querySelector('.container');
		const pageBottom = 11 * 96 - parseFloat(getComputedStyle(container).paddingBottom);  // Letter, 96 px per inch
		const printed = () => [...history.querySelectorAll('.job-item:not(.no-print):not(.print-dropped)')];
		const bottom = el => el.getBoundingClientRect().bottom + scrollY + parseFloat(getComputedStyle(el).marginBottom);
		for (;;) {
			const items = printed();
			if (!items.length || bottom(items[items.length - 1]) <= pageBottom) break;
			const roles = items.flatMap(item => [...item.querySelectorAll('.job-row:not(.print-dropped)')]);
			if (roles.length <= 1) break;  // even the newest role doesn't fit: leave it to the 2-page check
			const oldest = roles.reduce((a, b) => Number(b.dataset.end) <= Number(a.dataset.end) ? b : a);
			oldest.classList.add('print-dropped');
			left.push(oldest.querySelector('.role-title').textContent);
			const item = oldest.closest('.job-item');
			const kept = [...item.querySelectorAll('.job-row:not(.print-dropped)')];
			if (!kept.length) item.classList.add('print-dropped');
			else {
				const used = new Set(kept.flatMap(r => r.dataset.codes.split(' ')));
				item.querySelectorAll('.company-row li[data-code]').forEach(li => { if (!used.has(li.dataset.code)) li.remove(); });
			}
		}
		return left;
	};

	// Timeline
	const grid = document.getElementById('timeline-grid');
	const headings = document.getElementById('timeline-headings');
	if (!grid || !headings) return;

	const filled = {};
	let lastYear = new Date().getFullYear();
	for (const job of jobs) {
		job.roles.forEach((role, i) => {
			for (const entry of role.when) {
				const { letters, from, to } = whenParts(entry, job);
				lastYear = Math.max(lastYear, Number(to.slice(0, 4)));
				for (let n = quarter(from); n <= quarter(to); n++) {
					filled[job.industry + n] = `<a href="#${job.id}-${i + 1}" class="table-job${i % 2 ? ' role-alt' : ''}" data-role="${job.id}-${i + 1}">${esc(letters)}</a>`;
				}
			}
		});
	}

	const printFrom = lastYear - printYears + 1;
	// On the PDF, leave out a row that's switched off (print: false) or that
	// has no work in the printed years
	const printRow = row => row.print !== false && Object.keys(filled).some(key =>
		key.startsWith(row.id) && Number(key.slice(row.id.length)) >= printFrom * 4);
	headings.innerHTML = '<div class="timeline-headings-item"></div>' + industries.map(row =>
		`<div class="timeline-headings-item${printRow(row) ? '' : ' no-print'}">${esc(row.name)}</div>`).join('');

	let html = '';
	for (let year = firstYear; year <= lastYear; year++) {
		html += `<div class="div-table-year-group${year < printFrom ? ' no-print' : ''}"><div><div class="div-table-row row-year">${year}</div></div>`;
		for (const row of industries) {
			html += `<div class="div-table-row row-cell${printRow(row) ? '' : ' no-print'}">`;
			for (let q = 0; q < 4; q++) html += filled[row.id + (year * 4 + q)] || '<div></div>';
			html += '</div>';
		}
		html += '</div>';
	}
	grid.innerHTML = html;

	// Sticky timeline and company names: measure them so a job title you jump
	// to from the timeline lands just below them instead of hiding underneath
	const timeline = document.querySelector('.employment .timeline');
	const setStickyHeight = () => {
		const root = document.documentElement.style;
		const company = document.querySelector('#job-history .company-row');
		root.setProperty('--sticky-h', timeline && getComputedStyle(timeline).position === 'sticky' ? timeline.getBoundingClientRect().height + 'px' : '0px');
		root.setProperty('--company-h', company && getComputedStyle(company).position === 'sticky' ? company.offsetHeight + 'px' : '0px');
		const table = grid.closest('.timeline-table');
		if (table) root.setProperty('--timeline-grid-h', (grid.querySelector('.div-table-year-group > .div-table-row:last-child').getBoundingClientRect().bottom - table.getBoundingClientRect().top) + 'px');  // down to the last row, not the scroll bar
	};
	setStickyHeight();
	window.addEventListener('resize', setStickyHeight);
	// Re-measure if the timeline's height changes later (fonts, zoom, scrollbar)
	if (timeline && window.ResizeObserver) new ResizeObserver(setStickyHeight).observe(timeline);
	if (document.fonts) document.fonts.ready.then(setStickyHeight);
	// A thin line under the company name while it's pinned under the timeline
	const companies = [...document.querySelectorAll('#job-history .job-item > .company-row')];
	const markStuck = () => {
		const top = timeline ? timeline.getBoundingClientRect().bottom : 0;
		for (const row of companies) {
			const pinned = getComputedStyle(row).position === 'sticky'
				&& row.getBoundingClientRect().top <= top + 1
				&& row.parentElement.getBoundingClientRect().bottom > row.getBoundingClientRect().bottom + 1;
			row.classList.toggle('stuck', pinned);
			// Being pushed up and out at the end of its company: hide it, so a
			// sliver of it never shows under the timeline next to the next one
			row.classList.toggle('leaving', getComputedStyle(row).position === 'sticky'
				&& row.getBoundingClientRect().top < top - 2);
		}
	};
	window.addEventListener('scroll', markStuck, { passive: true });
	window.addEventListener('resize', markStuck);
	markStuck();

	// Hovering a job title in the list turns that role's boxes on the timeline
	// the darker logo colour. Each title and box carries a
	// data-role like "axiom-group-2" (job id + role number), set above.
	const highlightRole = role => {
		grid.classList.toggle('timeline-focus', !!role);
		grid.querySelectorAll('.hl').forEach(el => el.classList.remove('hl'));
		if (!role) return;
		const boxes = [...grid.querySelectorAll(`[data-role="${CSS.escape(role)}"]`)];
		boxes.forEach(el => el.classList.add('hl'));
		// If any of the role's boxes are scrolled out of view sideways, slide
		// the timeline so they're all visible (centred if they fit)
		const scroller = grid.closest('.div-table-container');
		if (!scroller || !boxes.length || scroller.scrollWidth <= scroller.clientWidth) return;
		const view = scroller.getBoundingClientRect();
		const left = Math.min(...boxes.map(el => el.getBoundingClientRect().left));
		const right = Math.max(...boxes.map(el => el.getBoundingClientRect().right));
		const label = grid.querySelector('.row-cell');  // the pinned industry labels on the left
		const viewLeft = view.left + (label && getComputedStyle(label).position === 'sticky' ? label.getBoundingClientRect().width : 0);
		if (left >= viewLeft && right <= view.right) return;
		const middle = (left + right) / 2 - (viewLeft + view.right) / 2;
		const shift = right - left > view.right - viewLeft ? right - view.right : middle;  // too wide to fit: show the newest end
		scroller.scrollBy({ left: shift, behavior: 'smooth' });
	};
	// Only the title text itself counts, not the empty space beside it
	if (history) {
		history.addEventListener('mouseover', e => {
			const title = e.target.closest('.role-title');
			if (title) highlightRole(title.parentElement.dataset.role);
		});
		history.addEventListener('mouseout', e => {
			if (e.target.closest('.role-title')) highlightRole(null);
		});
	}
})();
