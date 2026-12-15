// Show the floating Download button once the page has scrolled a little.
const downloadButton = document.querySelector('.footer');

if (downloadButton) {
	const update = () => downloadButton.classList.toggle('active', window.scrollY > 400);
	window.addEventListener('scroll', update, { passive: true });
	update();
}

// The Download button gives the PDF in today's colours. GitHub makes one PDF
// per scheme every time the resume is updated (.github/workflows/deploy.yaml).
// Whatever the scheme, it saves as "Michael Raiwet Resume.pdf".
const scheme = document.documentElement.dataset.scheme;
if (downloadButton && scheme) {
	downloadButton.href = `assets/pdf/resume/michael-raiwet-resume-${scheme}.pdf`;
}

// Second line of the button: the date the PDFs were made. GitHub writes it to
// assets/pdf/resume/pdf-date.json each time it makes them. If it can't be
// read (e.g. testing on your own computer), the button just says "PDF".
const pdfDate = document.getElementById('pdf-date');
if (pdfDate) {
	fetch('assets/pdf/resume/pdf-date.json', { cache: 'no-cache' })
		.then(r => r.ok ? r.json() : null)
		.then(info => { if (info && info.date) pdfDate.textContent = `PDF · ${info.date}`; })
		.catch(() => {});
}
