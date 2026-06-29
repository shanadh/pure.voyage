/**
 * Pure Voyage - JavaScript Client Logic (Lakshadweep Edition)
 * Handles:
 * 1. Sticky navigation on scroll
 * 2. Mobile hamburger menu toggle
 * 3. Image gallery lightbox with keyboard navigation
 * 4. Floating widgets (WhatsApp float, Back to Top button)
 * 5. Enquiry form submission & auto-redirection to WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. GALLERY LIGHTBOX IMAGE DATA ---
    const galleryImages = [
        { src: 'assets/hero_lakshadweep.jpg', caption: 'Pristine Lakshadweep Lagoon' },
        { src: 'assets/gallery_sunset.jpg', caption: 'Lakshadweep Beach Sunset' },
        { src: 'assets/itinerary_arrival.jpg', caption: 'Premium Beachside Resort' },
        { src: 'assets/itinerary_watersports.jpg', caption: 'Snorkeling in Turquoise Lagoon' },
        { src: 'assets/itinerary_boat.jpg', caption: 'Boat Ride in Crystal Waters' },
        { src: 'assets/itinerary_hotel.jpg', caption: 'Island Beach Villa Cozy Patio' }
    ];


    // --- 2. STICKY HEADER & NAV HIGHLIGHTS ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky class switch
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight active link based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });


    // --- 3. MOBILE MENU TOGGLE ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });


    // --- 4. PHOTO GALLERY LIGHTBOX ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let currentImgIndex = 0;

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            currentImgIndex = parseInt(item.getAttribute('data-index'));
            openLightbox(currentImgIndex);
        });
    });

    function openLightbox(index) {
        const item = galleryImages[index];
        lightboxImg.setAttribute('src', item.src);
        lightboxCaption.textContent = item.caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    function navigateLightbox(dir) {
        if (dir === 'next') {
            currentImgIndex = (currentImgIndex + 1) % galleryImages.length;
        } else if (dir === 'prev') {
            currentImgIndex = (currentImgIndex - 1 + galleryImages.length) % galleryImages.length;
        }
        openLightbox(currentImgIndex);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));

    // Close on clicking overlay outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard accessibility for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            navigateLightbox('next');
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox('prev');
        }
    });


    // --- 5. FLOATING WIDGETS ---
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    // --- 6. ENQUIRY FORM SUBMISSION VIA WHATSAPP ---
    const form = document.getElementById('booking-form');
    const successMsg = document.getElementById('form-success');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve field values
        const nameVal = document.getElementById('name').value.trim();
        const phoneVal = document.getElementById('phone').value.trim();
        const emailVal = document.getElementById('email').value.trim();
        const dateVal = document.getElementById('date').value;
        const travelersVal = document.getElementById('travelers').value;
        const selectEl = document.getElementById('package-select');
        const selectedPkgVal = selectEl ? selectEl.options[selectEl.selectedIndex].text : 'Lakshadweep Escape';
        const messageVal = document.getElementById('message').value.trim();

        // Compile WhatsApp text structure
        const waTextHeader = `🌴 *NEW TRAVEL ENQUIRY - PURE VOYAGE* 🌴%0A%0A`;
        const waTextBody = `👤 *Name:* ${nameVal}%0A` +
                           `📞 *Phone:* ${phoneVal}%0A` +
                           `✉️ *Email:* ${emailVal}%0A` +
                           `📅 *Travel Date:* ${dateVal}%0A` +
                           `👥 *Travelers:* ${travelersVal} Person(s)%0A` +
                           `🗺️ *Package:* ${selectedPkgVal}%0A`;
        
        let waTextNotes = '';
        if (messageVal) {
            waTextNotes = `%0A💬 *Custom Message:*%0A${messageVal}`;
        }

        const fullWAText = waTextHeader + waTextBody + waTextNotes;
        const targetNumber = '918593895718';
        const waApiUrl = `https://wa.me/${targetNumber}?text=${fullWAText}`;

        // Dynamic success state UI transition
        form.style.opacity = '0';
        setTimeout(() => {
            form.style.display = 'none';
            successMsg.style.display = 'flex';
            
            // Redirect to WhatsApp web/app after 2 seconds
            setTimeout(() => {
                window.open(waApiUrl, '_blank');
            }, 1800);
        }, 300);
    });

    // Global helper function to auto-select package in form dropdown
    window.selectPackage = function(pkgVal) {
        const selectEl = document.getElementById('package-select');
        if (selectEl) {
            selectEl.value = pkgVal;
        }
    };

});
