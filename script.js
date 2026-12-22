document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`; // Staggered delay
        observer.observe(card);
    });

    // The address is assembled here so that it never appears whole in the HTML,
    // which keeps it away from basic spam harvesters.
    const emailLink = document.getElementById('secure-email');
    const emailButton = document.getElementById('email-button');
    const copyButton = document.getElementById('copy-email');
    if (emailLink && emailButton && copyButton) {
        const email = `${emailLink.dataset.user}@${emailLink.dataset.domain}`;
        const subject = 'Demande de rendez-vous';
        const body = [
            'Bonjour Hélène,',
            '',
            "J'aimerais prendre rendez-vous.",
            '',
            'Mon nom : ',
            'Mon téléphone : ',
            'Mon besoin : ',
            'Mes disponibilités : '
        ].join('\r\n');

        emailLink.textContent = email;
        emailLink.href = `mailto:${email}`;
        emailButton.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        emailButton.hidden = false;

        // For visitors who use webmail and have no email app to open
        if (navigator.clipboard) {
            const copyLabel = copyButton.textContent;
            copyButton.hidden = false;
            copyButton.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(email);
                    copyButton.textContent = 'Adresse copiée';
                } catch {
                    copyButton.textContent = 'Copie impossible';
                }
                setTimeout(() => { copyButton.textContent = copyLabel; }, 3000);
            });
        }
    }

    const currentYear = document.getElementById('current-year');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
});
