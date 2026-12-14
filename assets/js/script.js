// Show the floating Download button once the page has scrolled a little.
const downloadButton = document.querySelector('.footer');

if (downloadButton) {
	const update = () => downloadButton.classList.toggle('active', window.scrollY > 400);
	window.addEventListener('scroll', update, { passive: true });
	update();
}
