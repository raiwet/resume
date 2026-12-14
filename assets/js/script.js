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
