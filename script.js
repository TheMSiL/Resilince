// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Fixed Button Show/Hide on Scroll
const fixedButton = document.getElementById('fixedButton');

window.addEventListener('scroll', () => {
	if (window.scrollY > 300) {
		fixedButton.classList.add('show');
	} else {
		fixedButton.classList.remove('show');
	}
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
	const question = item.querySelector('.faq-question');

	question.addEventListener('click', () => {
		const isActive = item.classList.contains('active');

		// Close all items
		faqItems.forEach(otherItem => {
			otherItem.classList.remove('active');
		});

		// If clicked item was not active, open it
		if (!isActive) {
			item.classList.add('active');
		}
	});
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();
		const href = this.getAttribute('href');

		if (href !== '#') {
			const target = document.querySelector(href);
			if (target) {
				target.scrollIntoView({
					behavior: 'smooth',
				});
			}
		}
	});
});
